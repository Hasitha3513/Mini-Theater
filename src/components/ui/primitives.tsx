import * as React from 'react';
import {Slot} from '@radix-ui/react-slot';
import * as Dialog from '@radix-ui/react-dialog';
import {X} from 'lucide-react';
import {cva,type VariantProps} from 'class-variance-authority';
import {cn} from '../../lib/utils';
const buttonVariants=cva('btn',{variants:{variant:{default:'btn-primary',secondary:'btn-secondary',ghost:'btn-ghost',danger:'btn-danger'},size:{default:'btn-md',sm:'btn-sm',lg:'btn-lg',icon:'btn-icon'}},defaultVariants:{variant:'default',size:'default'}});
export const Button=React.forwardRef<HTMLButtonElement,React.ButtonHTMLAttributes<HTMLButtonElement>&VariantProps<typeof buttonVariants>&{asChild?:boolean}>(({className,variant,size,asChild,...props},ref)=>{const Comp=asChild?Slot:'button';return <Comp ref={ref} className={cn(buttonVariants({variant,size}),className)} {...props}/>});
Button.displayName='Button';
export const Input=React.forwardRef<HTMLInputElement,React.InputHTMLAttributes<HTMLInputElement>>(({className,...props},ref)=><input ref={ref} className={cn('input',className)} {...props}/>);
Input.displayName='Input';
export function Card({className,...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={cn('card',className)} {...props}/>}
export function Badge({children,tone='neutral'}:{children:React.ReactNode;tone?:'neutral'|'success'|'warning'|'danger'|'info'}){return <span className={'badge badge-'+tone}><span className="badge-dot"/>{children}</span>}
export function Modal({open,onOpenChange,title,description,children,className}:{open:boolean;onOpenChange:(v:boolean)=>void;title:string;description?:string;children:React.ReactNode;className?:string}){const returnFocus=React.useRef<HTMLElement|null>(null);return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Portal><Dialog.Overlay className="dialog-overlay"/><Dialog.Content className={cn('dialog-content',className)} onOpenAutoFocus={()=>{returnFocus.current=document.activeElement as HTMLElement|null}} onCloseAutoFocus={e=>{if(returnFocus.current?.isConnected){e.preventDefault();returnFocus.current.focus()}}}><div className="dialog-head"><div><Dialog.Title className="dialog-title">{title}</Dialog.Title><Dialog.Description className="muted">{description||'Fictional demonstration record.'}</Dialog.Description></div><Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close"><X size={20}/></Button></Dialog.Close></div>{children}</Dialog.Content></Dialog.Portal></Dialog.Root>}
