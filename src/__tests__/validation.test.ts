import { describe, expect, it } from 'vitest';
import { LogInSchema, SignUpSchema } from '../components/AuthForms/validation';

describe('auth form schemas', () => {
  it('accepts valid log-in data', () => {
    expect(
      LogInSchema.safeParse({ email: 'nat@example.com', password: 'secret1' })
        .success
    ).toBe(true);
  });

  it('rejects a short password', () => {
    const result = LogInSchema.safeParse({
      email: 'nat@example.com',
      password: '123',
    });
    expect(result.success).toBe(false);
  });

  it('requires a non-blank name on sign-up', () => {
    const result = SignUpSchema.safeParse({
      username: '   ',
      email: 'nat@example.com',
      password: 'secret1',
    });
    expect(result.error?.issues[0].message).toBe('Name is required');
  });
});
