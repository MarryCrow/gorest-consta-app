import type { ComponentType } from 'react';
import { Button } from '@consta/uikit/Button';
import { TextField } from '@consta/uikit/TextField';

export const ConstaButton = Button as ComponentType<Record<string, unknown>>;
export const ConstaTextField = TextField as ComponentType<Record<string, unknown>>;
