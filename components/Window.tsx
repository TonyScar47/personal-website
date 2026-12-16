type WindowProps = {
  as?: 'section' | 'article' | 'div';
  area?: string;
  active?: boolean;
  className?: string;
  children: React.ReactNode;
};

export default function Window({
  as: Tag = 'section',
  area,
  active = false,
  className,
  children,
}: WindowProps) {
  const classes = ['window', active && 'window--active', area && `area-${area}`, className]
    .filter(Boolean)
    .join(' ');

  return <Tag className={classes}>{children}</Tag>;
}
