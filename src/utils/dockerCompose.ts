import { saveAs } from 'file-saver';
import * as yaml from 'js-yaml';
import type { DiagramNode, DockerComposeFile, ServiceDefinition } from '../types';
import { techStackItemsByName } from './techStack';

export const generateDockerCompose = (services: ServiceDefinition[]): DockerComposeFile => {
  const composeServices: Record<string, Omit<ServiceDefinition, 'id' | 'name'>> = {};
  const volumes: Record<string, { driver?: string; external?: boolean }> = {};

  services.forEach((service) => {
    const { name, ...serviceConfig } = service;
    composeServices[name] = serviceConfig;

    // Extract volume names for the volumes section
    if (serviceConfig.volumes) {
      serviceConfig.volumes.forEach((volume) => {
        if (volume.includes(':')) {
          const [volumeName] = volume.split(':');
          if (!volumeName.startsWith('./') && !volumeName.startsWith('/')) {
            volumes[volumeName] = {};
          }
        }
      });
    }
  });

  return {
    version: '3.8',
    services: composeServices,
    ...(Object.keys(volumes).length > 0 && { volumes }),
  };
};

export const generateYamlString = (composeFile: DockerComposeFile): string => {
  return yaml.dump(composeFile, {
    indent: 2,
    lineWidth: -1,
    noRefs: true,
    quotingType: '"',
  });
};

export const generateMermaidDiagram = (services: ServiceDefinition[]): string => {
  if (services.length === 0) {
    return 'graph TD\n    A[No Services Added]';
  }

  const nodes: DiagramNode[] = services.map((service) => ({
    id: service.id,
    name: service.name,
    type: 'service',
    color: techStackItemsByName[service.name.toLowerCase().replace(/[^a-z0-9]/g, '_')]?.color || '#2563eb',
    dependencies: service.depends_on || [],
  }));

  let mermaidCode = 'graph LR\n';
  
  // Add root node
  mermaidCode += '    Root[App]\n';
  
  // Add service nodes with better styling
  nodes.forEach((node) => {
    const shape = getServiceShape(node.name);
    mermaidCode += `    ${node.id}${shape}\n`;
  });

  // Connect root to all services (horizontal layout)
  nodes.forEach((node) => {
    mermaidCode += `    Root --> ${node.id}\n`;
  });

  // Add service dependencies (horizontal connections)
  nodes.forEach((node) => {
    node.dependencies.forEach((dep) => {
      const depNode = nodes.find((n) => n.name === dep);
      if (depNode) {
        mermaidCode += `    ${depNode.id} -.-> ${node.id}\n`;
      }
    });
  });

  // Add styling classes
  mermaidCode += '\n    classDef root fill:#f9f9f9,stroke:#d4af37,stroke-width:3px,color:#000;';
  mermaidCode += '\n    classDef database fill:#e8f5e8,stroke:#52c41a,stroke-width:2px;';
  mermaidCode += '\n    classDef cache fill:#fff2e8,stroke:#fa8c16,stroke-width:2px;';
  mermaidCode += '\n    classDef web fill:#e6f7ff,stroke:#1890ff,stroke-width:2px;';
  mermaidCode += '\n    classDef runtime fill:#f6ffed,stroke:#52c41a,stroke-width:2px;';
  mermaidCode += '\n    classDef queue fill:#fff1f0,stroke:#ff4d4f,stroke-width:2px;';
  mermaidCode += '\n    classDef monitoring fill:#f9f0ff,stroke:#722ed1,stroke-width:2px;';
  mermaidCode += '\n    classDef devops fill:#e6fffb,stroke:#13c2c2,stroke-width:2px;';
  mermaidCode += '\n    classDef search fill:#fffbe6,stroke:#fadb14,stroke-width:2px;';
  mermaidCode += '\n    classDef default fill:#f0f2f5,stroke:#434343,stroke-width:2px;';

  // TODO: make stroke colors consistent with tech stack colors and fill colors consistent with category colors

  // Apply classes to nodes
  mermaidCode += '\n    class Root root;';
  
  nodes.forEach((node) => {
    const category = getServiceCategory(node.name);
    mermaidCode += `\n    class ${node.id} ${category};`;
  });

  return mermaidCode;
};

// Helper function to determine service shape based on type
const getServiceShape = (serviceName: string): string => {
  const name = serviceName.toLowerCase().replace(/[^a-z0-9]/g, '_');

  if (techStackItemsByName[name]?.category === 'database') {
    return `[(${serviceName})]`; // Database cylinder shape
  }

  if (techStackItemsByName[name]?.category === 'cache') {
    return `[[${serviceName}]]`; // Cache subroutine shape
  }

  if (techStackItemsByName[name]?.category === 'web') {
    return `([${serviceName}])`; // Web rounded box shape
  }

  if (techStackItemsByName[name]?.category === 'runtime') {
    return `{{${serviceName}}}`; // Runtime hexagon shape
  }

  if (techStackItemsByName[name]?.category === 'devops') {
    return `[/${serviceName}\\]`; // DevOps trapezoid shape
  }

  if (techStackItemsByName[name]?.category === 'monitoring') {
    return `(((${serviceName})))`; // Monitoring double circle shape
  }

  if (techStackItemsByName[name]?.category === 'search') {
    return `((${serviceName}))`; // Search circle shape
  }

  if (techStackItemsByName[name]?.category === 'proxy') {
    return `[\\${serviceName}/]`; // Proxy reverse trapezoid shape
  }

  if (techStackItemsByName[name]?.category === 'queue') {
    return `>${serviceName}]`; // Queue asymmetric shape
  }
  
  return `[${serviceName}]`; // Default rectangle
};

// Helper function to get service category for styling
const getServiceCategory = (serviceName: string): string => {
  const name = serviceName.toLowerCase().replace(/[^a-z0-9]/g, '_');

  return techStackItemsByName[name]?.category || 'default';
};

export const downloadDockerCompose = (composeFile: DockerComposeFile): void => {
  const yamlString = generateYamlString(composeFile);
  const blob = new Blob([yamlString], { type: 'application/x-yaml;charset=utf-8' });
  saveAs(blob, 'docker-compose.yml');
};

export const downloadMermaidDiagram = (services: ServiceDefinition[]): void => {
  const mermaidCode = generateMermaidDiagram(services);
  const markdownContent = `# Docker Compose Architecture\n\n\`\`\`mermaid\n${mermaidCode}\n\`\`\``;
  const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
  saveAs(blob, 'architecture-diagram.md');
};

export const validateServiceName = (name: string): boolean => {
  return /^[a-zA-Z0-9_-]+$/.test(name) && name.length > 0;
};

export const generateUniqueId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};
