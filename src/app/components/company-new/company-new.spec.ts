import { CompanyNew } from './company-new';

describe('CompanyNew validation', () => {
  let form: CompanyNew['newCompanyForm'];

  beforeEach(() => {
    form = new CompanyNew().newCompanyForm;
    form.patchValue({ name: 'UAB Test', email: 'info@test.lt' });
  });

  it('is valid with required fields only', () => expect(form.valid).toBe(true));

  it.each([
    ['name', 'A'], ['name', 'x'.repeat(31)], ['name', null],
    ['code', '12a'], ['vat_code', 'LV123'], ['vat_code', 'LT'],
    ['email', 'blogas'], ['email', null],
    ['phone', '37065312345'], ['phone', '+3706'], ['phone', '+3706531234567'],
  ])('rejects %s = %s', (field, value) => {
    form.get(field)!.setValue(value);
    expect(form.valid).toBe(false);
  });

  it.each([['code', '123456'], ['vat_code', '123'], ['vat_code', 'LT123456789'], ['phone', '+37065312345'], ['phone', '+370653123']])(
    'accepts %s = %s', (field, value) => {
      form.get(field)!.setValue(value);
      expect(form.valid).toBe(true);
    });
});

describe('CompanyNew contacts', () => {
  it('requires name and surname once a contact is added', () => {
    const c = new CompanyNew();
    c.newCompanyForm.patchValue({ name: 'UAB Test', email: 'info@test.lt' });
    c.addContact();
    expect(c.newCompanyForm.valid).toBe(false);
    c.contacts[0].patchValue({ name: 'Jonas', surname: 'Jonaitis' });
    expect(c.newCompanyForm.valid).toBe(true);
  });
});
