import { ref, onMounted, onUnmounted } from 'vue';

export const useScroll = () => {
  const scrollY = ref(0);
  const scrollX = ref(0);
  const isScrolled = ref(false);
  const scrollDirection = ref<'up' | 'down'>('down');
  
  let lastScrollY = 0;

  const handleScroll = () => {
    scrollY.value = window.scrollY;
    scrollX.value = window.scrollX;
    isScrolled.value = window.scrollY > 100;
    
    if (window.scrollY > lastScrollY) {
      scrollDirection.value = 'down';
    } else {
      scrollDirection.value = 'up';
    }
    
    lastScrollY = window.scrollY;
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToElement = (element: HTMLElement) => {
    element.scrollIntoView({
      behavior: 'smooth'
    });
  };

  onMounted(() => {
    window.addEventListener('scroll', handleScroll);
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });

  return {
    scrollY,
    scrollX,
    isScrolled,
    scrollDirection,
    scrollToTop,
    scrollToElement
  };
};