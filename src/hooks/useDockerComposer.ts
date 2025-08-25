import { useCallback, useState } from 'react';
import type { ServiceDefinition, TechStackItem } from '../types';
import { generateUniqueId, validateServiceName } from '../utils/dockerCompose';

export const useDockerComposer = () => {
  const [services, setServices] = useState<ServiceDefinition[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceDefinition | null>(null);

  const addService = useCallback((techItem: TechStackItem) => {
    const newService: ServiceDefinition = {
      id: generateUniqueId(),
      name: techItem.name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      image: techItem.image,
      ports: techItem.defaultPorts,
      environment: techItem.defaultEnvironment,
      volumes: techItem.defaultVolumes,
      depends_on: [],
      restart: 'unless-stopped',
    };

    setServices((prev) => {
      // Check if service with this name already exists
      const existingService = prev.find((s) => s.name === newService.name);
      if (existingService) {
        // Generate a unique name by appending a number
        let counter = 1;
        let uniqueName = `${newService.name}_${counter}`;
        while (prev.find((s) => s.name === uniqueName)) {
          counter++;
          uniqueName = `${newService.name}_${counter}`;
        }
        newService.name = uniqueName;
      }
      return [...prev, newService];
    });
  }, []);

  const removeService = useCallback((serviceId: string) => {
    setServices((prev) => {
      const updatedServices = prev.filter((s) => s.id !== serviceId);
      // Remove this service from other services' depends_on
      return updatedServices.map((service) => ({
        ...service,
        depends_on: service.depends_on?.filter((dep) => {
          const depService = prev.find((s) => s.id === serviceId);
          return depService ? dep !== depService.name : true;
        }),
      }));
    });
    
    // Clear selection if the removed service was selected
    setSelectedService((prev) => prev?.id === serviceId ? null : prev);
  }, []);

  const updateService = useCallback((serviceId: string, updates: Partial<ServiceDefinition>) => {
    setServices((prev) => 
      prev.map((service) => 
        service.id === serviceId ? { ...service, ...updates } : service
      )
    );
    
    // Update selected service if it's the one being updated
    setSelectedService((prev) => 
      prev?.id === serviceId ? { ...prev, ...updates } : prev
    );
  }, []);

  const addDependency = useCallback((serviceId: string, dependsOnServiceId: string) => {
    const dependsOnService = services.find((s) => s.id === dependsOnServiceId);
    if (!dependsOnService) return;

    setServices((prev) =>
      prev.map((service) => {
        if (service.id === serviceId) {
          const currentDependencies = service.depends_on || [];
          if (!currentDependencies.includes(dependsOnService.name)) {
            return {
              ...service,
              depends_on: [...currentDependencies, dependsOnService.name],
            };
          }
        }
        return service;
      })
    );
  }, [services]);

  const removeDependency = useCallback((serviceId: string, dependencyName: string) => {
    setServices((prev) =>
      prev.map((service) => {
        if (service.id === serviceId) {
          return {
            ...service,
            depends_on: service.depends_on?.filter((dep) => dep !== dependencyName),
          };
        }
        return service;
      })
    );
  }, []);

  const clearAllServices = useCallback(() => {
    setServices([]);
    setSelectedService(null);
  }, []);

  const validateServiceUpdate = useCallback((name: string, serviceId: string): boolean => {
    if (!validateServiceName(name)) return false;
    
    // Check if name is already taken by another service
    const existingService = services.find((s) => s.name === name && s.id !== serviceId);
    return !existingService;
  }, [services]);

  return {
    services,
    selectedService,
    setSelectedService,
    addService,
    removeService,
    updateService,
    addDependency,
    removeDependency,
    clearAllServices,
    validateServiceUpdate,
  };
};
