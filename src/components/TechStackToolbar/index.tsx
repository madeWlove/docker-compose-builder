import { useDraggable } from '@dnd-kit/core';
import { Card, Tabs, Typography } from 'antd';
import classNames from 'classnames';
import React from 'react';

import { useTheme } from '../../hooks/useTheme';
import type { TechStackItem } from '../../types';

import CassandraIcon from '../../assets/icons/apache-cassandra.svg';
import ApacheIcon from '../../assets/icons/apache.svg';
import DjangoIcon from '../../assets/icons/django.svg';
import DockerIcon from '../../assets/icons/docker.svg';
import ElixirIcon from '../../assets/icons/elixir.svg';
import ErlangIcon from '../../assets/icons/erlang.svg';
import GoIcon from '../../assets/icons/go.svg';
import JavaIcon from '../../assets/icons/java.svg';
import MariaDBIcon from '../../assets/icons/mariadb.svg';
import MongoDBIcon from '../../assets/icons/mongodb.svg';
import MysqlIcon from '../../assets/icons/mysql.svg';
import NginxIcon from '../../assets/icons/nginx.svg';
import NodeJSIcon from '../../assets/icons/nodejs.svg';
import PhpIcon from '../../assets/icons/php.svg';
import PostgresqlIcon from '../../assets/icons/postgresql.svg';
import PythonIcon from '../../assets/icons/python.svg';
import RedisIcon from '../../assets/icons/redis.svg';
import RubyIcon from '../../assets/icons/ruby.svg';
import RustIcon from '../../assets/icons/rust.svg';
import ScalaIcon from '../../assets/icons/scala.svg';

import './TechStackToolbar.css';

const { Text } = Typography;

interface TechStackItemProps {
  item: TechStackItem;
}

const ICONS: Record<string, string> = {
  apache: ApacheIcon,
  cassandra: CassandraIcon,
  django: DjangoIcon,
  docker: DockerIcon,
  go: GoIcon,
  java: JavaIcon,
  elixir: ElixirIcon,
  erlang: ErlangIcon,
  nginx: NginxIcon,
  "node.js": NodeJSIcon,
  mongodb: MongoDBIcon,
  mariadb: MariaDBIcon,
  mysql: MysqlIcon,
  php: PhpIcon,
  postgresql: PostgresqlIcon,
  python: PythonIcon,
  redis: RedisIcon,
  rust: RustIcon,
  ruby: RubyIcon,
  scala: ScalaIcon,
}

const DraggableTechItem: React.FC<TechStackItemProps> = ({ item }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    data: { item },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isDragging ? 1000 : 'auto',
      }
    : { cursor: 'grab' };

  return (
    <Card
      ref={setNodeRef}
      style={{
        ...style,
        width: 120,
        margin: 8,
        textAlign: 'center',
        borderColor: isDragging ? '#1890ff' : undefined
      }}
      {...listeners}
      {...attributes}
      hoverable
      size="small"
      title={null}
      styles={{ body:  { padding: 12 } }}
    >
      <div
        className='names'
        style={{ backgroundColor: ICONS[item.name.toLowerCase()] ? 'transparent' : item.color }}
      >
        {
          ICONS[item.name.toLowerCase()]
            ? <img width={32} alt={item.name} src={ICONS[item.name.toLowerCase()]} />
            : item.name.substring(0, 2).toUpperCase()
        }
      </div>
      <Text strong style={{ fontSize: 12, display: 'block' }}>
        {item.name}
      </Text>
      <Text type="secondary" style={{ fontSize: 10 }}>
        {item.description.substring(0, 30)}...
      </Text>
    </Card>
  );
};

interface TechStackToolbarProps {
  items: TechStackItem[];
}

export const TechStackToolbar: React.FC<TechStackToolbarProps> = ({ items }) => {
  const { theme } = useTheme();
  const categories = Array.from(new Set(items.map(item => item.category)));

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      database: 'Databases',
      cache: 'Cache',
      web: 'Web Servers',
      queue: 'Message Queues',
      monitoring: 'Monitoring',
      proxy: 'Proxies',
      runtime: 'Runtimes',
      devops: 'DevOps & CI/CD',
      search: 'Search Engines'
    };
    return labels[category] || category;
  };

  return (
    <nav className={classNames('tabs', { 'dark': theme === 'dark' })}>
      <Tabs
        type="card"
        size="small"
        items={categories.map((category) => ({
          key: category,
          label: getCategoryLabel(category),
          children: (
            <div style={{ display: 'flex', flexWrap: 'wrap', padding: '8px 0' }}>
              {items
                .filter((item) => item.category === category)
                .map((item) => (
                  <DraggableTechItem key={item.id} item={item} />
                ))}
            </div>
          ),
        }))}
      />
    </nav>
  );
};
