import { useEffect } from 'react';

export function usePageMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attribute: 'name' | 'property', key: string) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    };

    const updateOgTitle = () => {
      let tag = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', 'og:title');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', title);
    };

    updateMeta('meta[name="description"]', 'name', 'description');
    updateMeta('meta[property="og:description"]', 'property', 'og:description');
    updateOgTitle();
  }, [title, description]);
}
