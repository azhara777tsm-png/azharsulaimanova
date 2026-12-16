export function passwordLevel(value) {
  if (!value) return 0;
  const length = [...value].length;
  const weakPattern = /^(password|qwerty|123456|admin|пароль)|^(.)\1+$/iu.test(value);
  if (length < 8 || weakPattern) return 1;
  return length >= 16 && new Set(value).size >= 8 ? 3 : 2;
}

export function questionErrors({ name = '', email = '', phone = '', message = '' }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Введи имя (минимум 2 символа).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email.trim())) errors.email = 'Проверь адрес почты.';
  if (phone.trim() && !/^\+?[\d\s().-]{7,20}$/u.test(phone.trim())) errors.phone = 'Проверь номер телефона.';
  if (message.trim().length < 10) errors.message = 'Напиши вопрос (минимум 10 символов).';
  return errors;
}
