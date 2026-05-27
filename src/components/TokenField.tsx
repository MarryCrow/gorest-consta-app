import { ConstaTextField } from './Consta';

interface TokenFieldProps {
  value: string;
  error: string;
  onChange: (value: string) => void;
  onValidate: () => void;
}

const extractValue = (payload: unknown): string => {
  if (typeof payload === 'string') {
    return payload;
  }

  if (payload && typeof payload === 'object') {
    if ('value' in payload) {
      return String((payload as { value?: unknown }).value ?? '');
    }

    if ('target' in payload) {
      const target = (payload as { target?: { value?: unknown } }).target;
      return String(target?.value ?? '');
    }
  }

  return '';
};

export const TokenField = ({ value, error, onChange, onValidate }: TokenFieldProps) => (
  <div className="token-field">
    <ConstaTextField
      label="Access token"
      placeholder="Вставьте GoREST access token"
      type="password"
      value={value}
      onChange={(payload: unknown) => onChange(extractValue(payload))}
      onBlur={onValidate}
      status={error ? 'alert' : undefined}
      caption={error || 'Токен сохраняется в localStorage браузера'}
      width="full"
      size="m"
    />
  </div>
);
