import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import React from 'react';

import { useTheme } from '../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      type="text"
      icon={theme === 'light' ? <MoonOutlined /> : <SunOutlined />}
      onClick={toggleTheme}
      size="large"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      style={{
        color: theme === 'dark' ? '#fff' : '#000',
      }}
    />
  );
};
