import { QuestionCircleOutlined } from '@ant-design/icons';
import { Alert, Collapse, Space, Typography } from 'antd';
import classNames from 'classnames';
import React from 'react';

import { useTheme } from '../../hooks/useTheme';

import './FAQ.css';

const { Title, Paragraph, Link } = Typography;

interface FAQItem {
  question: string;
  answer: string;
}

// TODO: language support
const faqItems: FAQItem[] = [
  {
    question: 'How do I add services to my Docker Compose file?',
    answer: 'Simply drag and drop technology blocks from the top toolbar onto the diagram panel. Each block represents a pre-configured service with sensible defaults.',
  },
  {
    question: 'Can I modify the generated configuration?',
    answer: 'Yes! While this tool generates a basic configuration, you can edit the downloaded YAML file to customize ports, environment variables, volumes, and other settings according to your needs.',
  },
  {
    question: 'What is the Mermaid diagram for?',
    answer: 'The Mermaid diagram provides a visual representation of your service architecture, showing dependencies between services. It\'s useful for documentation and understanding service relationships.',
  },
  {
    question: 'How do service dependencies work?',
    answer: 'Dependencies are automatically suggested based on common patterns (e.g., web services depending on databases). You can modify these in the generated YAML file using the "depends_on" directive.',
  },
  {
    question: 'What Docker Compose version is used?',
    answer: 'This tool generates Docker Compose files using version 3.8, which is compatible with most modern Docker installations and provides access to all essential features.',
  },
  {
    question: 'Are the default passwords secure?',
    answer: 'No! The generated passwords are defaults for development purposes only. Always change passwords, use secrets management, and follow security best practices for production deployments.',
  },
  {
    question: 'Can I use this for production?',
    answer: 'This tool is designed for rapid prototyping and development. For production use, review and customize the generated configuration, add proper security measures, resource limits, and health checks.',
  },
  {
    question: 'How do I run the generated Docker Compose file?',
    answer: 'Save the downloaded file as "docker-compose.yml" in your project directory, then run "docker-compose up -d" to start all services in detached mode.',
  },
];

export const FAQ: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className={classNames('faq-container', { 'dark': theme === 'dark' })}>
      <div className='faq-area'>
        <Space align="center" style={{ marginBottom: 24 }}>
          <QuestionCircleOutlined style={{ fontSize: 24, color: '#1890ff' }} />
          <Title level={2} style={{ margin: 0 }}>
            Frequently Asked Questions
          </Title>
        </Space>

        <Collapse
          ghost
          expandIconPosition="end"
          style={{ marginBottom: 32 }}
          items={faqItems.map((item, index) => ({
            key: index,
            label: (
              <Title level={4} style={{ margin: 0 }}>
                {item.question}
              </Title>
            ),
            children: (
              <Paragraph style={{
                marginBottom: 0,
                color: theme === 'dark' ? '#bfbfbf' : '#666'
              }}>
                {item.answer}
              </Paragraph>
            )
          }))}
        />

        <Alert
          message="Need More Help?"
          description={
            <Paragraph style={{ marginBottom: 0 }}>
              For additional Docker Compose documentation, visit the {' '}
              <Link
                href="https://docs.docker.com/compose/"
                target="_blank"
                rel="noopener noreferrer"
              >
                official Docker documentation
              </Link>
              .
            </Paragraph>
          }
          type="info"
          showIcon
        />
      </div>
    </div>
  );
};
