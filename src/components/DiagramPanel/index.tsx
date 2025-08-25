import { CloseOutlined, DeleteOutlined, DownloadOutlined, PartitionOutlined } from '@ant-design/icons';
import { useDroppable } from '@dnd-kit/core';
import { Button, Card, Empty, message, Space, Tag, Typography } from 'antd';
import classNames from 'classnames';
import mermaid from 'mermaid';
import React, { useEffect, useRef } from 'react';

import type { ServiceDefinition } from '../../types';
import { downloadMermaidDiagram, generateMermaidDiagram } from '../../utils/dockerCompose';

import './DiagramPanel.css';

const { Title, Text } = Typography;

interface DiagramPanelProps {
  services: ServiceDefinition[];
  onRemoveService: (serviceId: string) => void;
  onClearAll: () => void;
}

export const DiagramPanel: React.FC<DiagramPanelProps> = ({
  services,
  onRemoveService,
  onClearAll,
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: 'diagram-panel',
  });
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
      flowchart: {
        curve: 'basis',
        padding: 20,
      },
    });
  }, []);

  useEffect(() => {
    const renderDiagram = async () => {
      if (diagramRef.current && services.length > 0) {
        const diagramCode = generateMermaidDiagram(services);

        try {
          // Clear previous diagram
          diagramRef.current.innerHTML = '';

          const { svg } = await mermaid.render('mermaid-diagram', diagramCode);
          diagramRef.current.innerHTML = svg;
        } catch (error) {
          console.error('Error rendering Mermaid diagram:', error);
          diagramRef.current.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #ff4d4f;">
              <p>Error rendering diagram</p>
            </div>
          `;
        }
      }
    };

    renderDiagram();
  }, [services]);

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    // This will be handled by the DnD Kit
  };

  const handleDownload = () => {
    downloadMermaidDiagram(services);
    message.success('Mermaid diagram downloaded');
  };

  const handleClearAll = () => {
    onClearAll();
    message.success('All services cleared');
  };

  return (
    <Card
      title={
        <Space>
          <PartitionOutlined />
          <Title level={4} style={{ margin: 0 }}>Architecture Diagram</Title>
        </Space>
      }
      extra={
        <Space>
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={handleDownload}
            disabled={services.length === 0}
          >
            Download
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={handleClearAll}
            disabled={services.length === 0}
          >
            Clear All
          </Button>
        </Space>
      }
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      styles={{ body: { flex: 1, overflow: 'auto', padding: 16 } }}
    >
      <div
        ref={setNodeRef}
        className={classNames('mermaid-container', {'over': isOver })}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {services.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                <Text strong>No services added yet</Text>
                <br />
                <Text type="secondary">Drag technology blocks here to start building your architecture</Text>
              </span>
            }
          />
        ) : (
          <div className='mermaid-area'>
            <div className='diagram-area'>
              <div ref={diagramRef} className='diagram' />
            </div>

            {/* Service List */}
            <div className='service-list'>
              <Text strong style={{ display: 'block', marginBottom: 8 }}>Services:</Text>
              <Space wrap>
                {services.map((service) => (
                  <Tag
                    key={service.id}
                    closable
                    onClose={() => onRemoveService(service.id)}
                    closeIcon={<CloseOutlined />}
                    color="blue"
                  >
                    {service.name}
                  </Tag>
                ))}
              </Space>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
