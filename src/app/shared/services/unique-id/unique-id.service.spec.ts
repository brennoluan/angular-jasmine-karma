import { UniqueIdService } from './unique-id.service';

describe(UniqueIdService.name, () => {
  let service: UniqueIdService = null;

  beforeEach(() => {
    service = new UniqueIdService();
  });

  it(`#${UniqueIdService.prototype.generateUniqueIDWithPrefix.name} 
    should generate a unique id when called with prefix`, () => {
    const prefix = 'app';
    const id = service.generateUniqueIDWithPrefix(prefix);
    expect(id.startsWith(`${prefix}-`)).toBeTrue();
  });

  it(`#${UniqueIdService.prototype.generateUniqueIDWithPrefix.name} 
    should not generate duplicate IDs when called multiple times`, () => {
    const ids = new Set();
    for (let i = 0; i < 50; i++) {
      ids.add(service.generateUniqueIDWithPrefix('app'));
    }
    expect(ids.size).toBe(50);
  });

  it(`#${UniqueIdService.prototype.getNumberOfGenerateUniqueIds.name} 
    should return the number of generated ids when called`, () => {
    service.generateUniqueIDWithPrefix('app');
    service.generateUniqueIDWithPrefix('app');
    expect(service.getNumberOfGenerateUniqueIds()).toBe(2);
  });

  it(`#${UniqueIdService.prototype.generateUniqueIDWithPrefix.name}
    should throw when called with empty`, () => {
    const emptyValues = [null, undefined, '', '0', '1'];
    emptyValues.forEach((emptyValue) => {
      expect(() => service.generateUniqueIDWithPrefix(emptyValue))
        .withContext(`Empty value: ${emptyValue}`)
        .toThrow();
    });
  });
});
