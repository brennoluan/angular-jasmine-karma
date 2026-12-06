import { UniqueIdService } from './unique-id.service';

describe(UniqueIdService.name, () => {
  it(`#${UniqueIdService.prototype.generateUNiqueIDWithPrefix.name} should generate a unique id when called with prefix`, () => {
    const service = new UniqueIdService();
    const prefix = 'animal';
    const id = service.generateUNiqueIDWithPrefix(prefix);
    expect(id.startsWith(`${prefix}-`)).toBeTrue();
  });
});
