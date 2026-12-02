import type { MetadataRoute } from 'next';
import { physiotherapyServices } from './services/service-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://urmilaphysiocare.com';
  const paths = ['', '/booking', '/services', '/about', '/gorakhpur',
    ...physiotherapyServices.map(service => `/services/${service.slug}`),
  ];
  return paths.map(path => ({ url: `${baseUrl}${path || '/'}` }));
}
