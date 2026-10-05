'use client';

import { useEffect, useState } from 'react';

export default function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0] ?? '');
      return;
    }
    let r = 0;
    let c = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[r] ?? '';
      setText(word.slice(0, c));
      if (!deleting && c < word.length) {
        c++;
      } else if (!deleting && c === word.length) {
        deleting = true;
        timer = setTimeout(tick, 1400);
        return;
      } else if (deleting && c > 0) {
        c--;
      } else {
        deleting = false;
        r = (r + 1) % words.length;
      }
      timer = setTimeout(tick, deleting ? 45 : 85);
    };

    tick();
    return () => clearTimeout(timer);
  }, [words]);

  return <span>{text}</span>;
}
