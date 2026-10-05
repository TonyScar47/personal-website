type PromptProps = {
  command: string;
  path?: string;
};

export default function Prompt({ command, path }: PromptProps) {
  if (!path) {
    return (
      <p className="eyebrow">
        <span className="prompt">$</span> <span className="cmd">{command}</span>
      </p>
    );
  }

  return (
    <p className="eyebrow">
      <span className="prompt">tonyscar47@poliba</span>:<span className="path">{path}</span>$ {command}
    </p>
  );
}
