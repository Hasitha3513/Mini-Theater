export class MigrationError extends Error {
 constructor(public readonly path:string,message:string){super(path+': '+message);this.name='MigrationError'}
}
export function migrationAssert(condition:unknown,path:string,message:string):asserts condition{if(!condition)throw new MigrationError(path,message)}
