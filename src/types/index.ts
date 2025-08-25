export interface ServiceDefinition {
  id: string;
  name: string;
  image: string;
  ports?: string[];
  environment?: Record<string, string>;
  volumes?: string[];
  depends_on?: string[];
  networks?: string[];
  restart?: 'no' | 'always' | 'on-failure' | 'unless-stopped';
  command?: string;
  healthcheck?: {
    test: string[];
    interval?: string;
    timeout?: string;
    retries?: number;
  };
}

export interface TechStackItem {
  id: string;
  name: string;
  image: string;
  color: string;
  defaultPorts?: string[];
  defaultEnvironment?: Record<string, string>;
  defaultVolumes?: string[];
  description: string;
  category: 'database' | 'cache' | 'web' | 'queue' | 'monitoring' | 'proxy' | 'runtime' | 'devops' | 'search';
}

export interface DiagramNode {
  id: string;
  name: string;
  type: string;
  color: string;
  dependencies: string[];
}

export interface Position {
  x: number;
  y: number;
}

export interface DockerComposeFile {
  version: string;
  services: Record<string, Omit<ServiceDefinition, 'id' | 'name'>>;
  networks?: Record<string, { driver?: string; external?: boolean }>;
  volumes?: Record<string, { driver?: string; external?: boolean }>;
}
