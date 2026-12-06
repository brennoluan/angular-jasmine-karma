import { UniqueIdService } from './unique-id.service';

describe(UniqueIdService.name, () => {
  it(`#${UniqueIdService.prototype.generateUNiqueIDWithPrefix.name} should generate a unique id when called with prefix`, () => {
    const service = new UniqueIdService();
    const prefix = 'app';
    const id = service.generateUNiqueIDWithPrefix(prefix);
    expect(id.startsWith(`${prefix}-`)).toBeTrue();
  });

  it(`#${UniqueIdService.prototype.generateUNiqueIDWithPrefix.name} should not generate duplicate IDs when called multiple times`, () => {
    const service = new UniqueIdService();
    const ids = new Set();
    for (let i = 0; i < 50; i++) {
      ids.add(service.generateUNiqueIDWithPrefix('app'));
    }
    expect(ids.size).toBe(50);
  });
});
