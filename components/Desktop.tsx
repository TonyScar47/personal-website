type DesktopProps = {
  sizes: string;
  lazy?: boolean;
};

export default function Desktop({ sizes, lazy = false }: DesktopProps) {
  return (
    <img
      className="desktop"
      src="/desktop-1280.webp"
      srcSet="/desktop-640.webp 640w, /desktop-1280.webp 1280w"
      sizes={sizes}
      width={1280}
      height={720}
      loading={lazy ? 'lazy' : undefined}
      fetchPriority={lazy ? undefined : 'high'}
      alt="My Arch Linux desktop: a terminal with a wolf drawn in ASCII next to Neovim open on the Hyprland config"
    />
  );
}
