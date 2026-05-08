import React from 'react';
import { cn } from '@/src/lib/utils';
import {
	LucideIcon,
	PlusIcon,
} from 'lucide-react';

type ContactInfoProps = React.ComponentProps<'div'> & {
	icon: LucideIcon;
	label: string;
	value: string;
	href?: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
	// Content props
	title?: string;
	description?: string;
	contactInfo?: ContactInfoProps[];
	formSectionClassName?: string;
};

export function ContactCard({
	title = 'Contact With Us',
	description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
	contactInfo,
	className,
	formSectionClassName,
	children,
	...props
}: ContactCardProps) {
	return (
		<div
			className={cn(
				'bg-[#0D0D0D] border border-white/10 relative grid h-full w-full shadow md:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden',
				className,
			)}
			{...props}
		>
			<PlusIcon className="absolute -top-3 -left-3 h-6 w-6 text-white/20" />
			<PlusIcon className="absolute -top-3 -right-3 h-6 w-6 text-white/20" />
			<PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6 text-white/20" />
			<PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6 text-white/20" />
			<div className="flex flex-col justify-between lg:col-span-2">
				<div className="relative h-full space-y-4 px-6 py-12 md:p-12 lg:p-16">
					<h1 className="text-4xl font-bold md:text-5xl lg:text-7xl tracking-tighter uppercase leading-none text-white">
						{title}<span className="text-white/20">.</span>
					</h1>
					<p className="text-gray-500 max-w-xl text-sm md:text-base lg:text-lg uppercase tracking-widest leading-relaxed">
						{description}
					</p>
					<div className="grid gap-6 mt-12 md:grid-cols-2 lg:grid-cols-3">
						{contactInfo?.map((info, index) => (
							<ContactInfo key={index} {...info} />
						))}
					</div>
				</div>
			</div>
			<div
				className={cn(
					'bg-white/5 flex h-full w-full items-center border-t border-white/10 p-8 md:col-span-1 md:border-t-0 md:border-l lg:p-12',
					formSectionClassName,
				)}
			>
				{children}
			</div>
		</div>
	);
}

function ContactInfo({
	icon: Icon,
	label,
	value,
	href,
	className,
	...props
}: ContactInfoProps) {
	const content = (
		<>
			<div className="bg-white/5 rounded-full p-4 border border-white/10 group-hover:border-white/30 transition-colors">
				<Icon className="h-6 w-6 text-white" />
			</div>
			<div>
				<p className="font-bold text-white uppercase text-[10px] tracking-widest">{label}</p>
				<p className="text-gray-500 text-xs mt-1">{value}</p>
			</div>
		</>
	);

	if (href) {
		return (
			<a 
				href={href} 
				className={cn('flex items-center gap-4 py-3 group transition-all hover:translate-x-1', className)}
				{...props as any}
			>
				{content}
			</a>
		);
	}

	return (
		<div className={cn('flex items-center gap-4 py-3', className)} {...props}>
			{content}
		</div>
	);
}
