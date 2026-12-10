import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';

// Without this script the thumbnails are plain links to the full-size image.
if (document.querySelector('[data-gallery]')) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: '[data-gallery]',
    children: 'a',
    pswpModule: () => import('photoswipe'),
  });
  lightbox.init();
}
