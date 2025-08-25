import type { DragEndEvent } from '@dnd-kit/core';
import { DndContext } from '@dnd-kit/core';
import { Col, ConfigProvider, Layout, Row, Typography, theme } from 'antd';

import { DiagramPanel } from './components/DiagramPanel';
import { FAQ } from './components/FAQ';
import { GHLogo } from './components/github.logo';
import { TechStackToolbar } from './components/TechStackToolbar';
import { ThemeToggle } from './components/ThemeToggle';
import { YamlPanel } from './components/YamlPanel';
import { useDockerComposer } from './hooks/useDockerComposer';
import { useTheme } from './hooks/useTheme';
import type { TechStackItem } from './types';
import { techStackItems } from './utils/techStack';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const {
    services,
    addService,
    removeService,
    clearAllServices,
  } = useDockerComposer();

  const { theme: currentTheme } = useTheme();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && over.id === 'diagram-panel') {
      const techItem = active.data.current?.item as TechStackItem;
      if (techItem) {
        addService(techItem);
      }
    }
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: currentTheme === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <DndContext onDragEnd={handleDragEnd}>
        <Layout style={{ minHeight: '100vh' }}>
          <Header style={{
            background: currentTheme === 'dark' ? '#141414' : '#fff',
            padding: '0 24px',
            borderBottom: `1px solid ${currentTheme === 'dark' ? '#333' : '#f0f0f0'}`,
            height: 'auto',
            lineHeight: 'normal',
            paddingTop: 16,
            paddingBottom: 16,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <Title level={1} style={{
                margin: 0,
                color: currentTheme === 'dark' ? '#fff' : '#1890ff'
              }}>
                Docker Compose Builder
              </Title>
              <Typography.Text type="secondary">
                Visual drag-and-drop tool for creating Docker Compose configurations
              </Typography.Text>
            </div>
            <div>
              <Title level={5}>
                <a
                  href='https://ko-fi.com/madewlove' title='https://ko-fi.com/madewlove'
                  style={{ display: 'flex', alignItems: 'center', gap: '1em' }}
                >
                  <img height={32} src="https://storage.ko-fi.com/cdn/logomarkLogo.png" alt="ko-fi logo" />{' '} Buy me a coffee
                </a>
              </Title>
              <Title level={5}>
                <a
                  href="https://github.com/madeWlove/docker-compose-builder"
                  style={{ display: 'flex', alignItems: 'center', gap: '1em' }}
                >
                  <span style={{ width: "32px", height: "32px", padding: 0, backgroundColor: "white", borderRadius: "50%"}}>
                    <GHLogo />
                    </span>
                    {' '} Contribute
                </a>
              </Title>
            </div>
            <ThemeToggle />
          </Header>

          <Layout>
            {/* Tech Stack Toolbar */}
            <TechStackToolbar items={techStackItems} />

            {/* Main Content Area */}
            <Content style={{
              padding: 16,
              background: currentTheme === 'dark' ? '#141414' : '#f5f5f5'
            }}>
              <Row gutter={16} style={{ height: 'calc(100vh - 280px)' }}>
                {/* Left Panel - Diagram */}
                <Col span={12} style={{ height: '100%' }}>
                  <DiagramPanel
                    services={services}
                    onRemoveService={removeService}
                    onClearAll={clearAllServices}
                  />
                </Col>

                {/* Right Panel - YAML */}
                <Col span={12} style={{ height: '100%' }}>
                  <YamlPanel services={services} />
                </Col>
              </Row>
            </Content>
          </Layout>

          {/* FAQ Section */}
          <FAQ />
          <a href="https://www.flaticon.com/free-icons/docker" title="docker icons">Docker icons created by Afian Rochmah Afif - Flaticon</a>
        </Layout>
      </DndContext>
    </ConfigProvider>
  );
}

export default App;
