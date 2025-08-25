import { CheckOutlined, CopyOutlined, DownloadOutlined, FileTextOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Space, Typography, message } from 'antd';
import classNames from 'classnames';
import React from 'react';

import { useTheme } from '../../hooks/useTheme';
import type { ServiceDefinition } from '../../types';
import { downloadDockerCompose, generateDockerCompose, generateYamlString } from '../../utils/dockerCompose';

import './YamlPanel.css';

const { Title, Text } = Typography;

interface YamlPanelProps {
  services: ServiceDefinition[];
}

export const YamlPanel: React.FC<YamlPanelProps> = ({ services }) => {
  const { theme } = useTheme();
  const [copied, setCopied] = React.useState(false);

  const dockerCompose = generateDockerCompose(services);
  const yamlString = generateYamlString(dockerCompose);

  const handleDownload = () => {
    downloadDockerCompose(dockerCompose);
    message.success('Docker Compose file downloaded');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(yamlString);
      setCopied(true);
      message.success('YAML copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      message.error('Failed to copy to clipboard');
    }
  };

  return (
    <Card
      title={
        <Space>
          <FileTextOutlined />
          <Title level={4} style={{ margin: 0 }}>Docker Compose YAML</Title>
        </Space>
      }
      extra={
        <Space>
          <Button
            icon={copied ? <CheckOutlined /> : <CopyOutlined />}
            onClick={handleCopy}
            disabled={services.length === 0}
            type={copied ? "default" : "text"}
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={handleDownload}
            disabled={services.length === 0}
          >
            Download
          </Button>
        </Space>
      }
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      styles={{ body: { flex: 1, overflow: 'auto', padding: 16 } }}
    >
      {services.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span>
              <Text strong>No services configured</Text>
              <br />
              <Text type="secondary">Add services to see the generated Docker Compose file</Text>
            </span>
          }
        />
      ) : (
        <div>
          <pre className={classNames('compose-area', { 'dark': theme === 'dark' })}>
            <code>{yamlString}</code>
          </pre>
          <div className='services-count'>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {services.length} service{services.length !== 1 ? 's' : ''} configured
            </Text>
          </div>
        </div>
      )}
    </Card>
  );
};
