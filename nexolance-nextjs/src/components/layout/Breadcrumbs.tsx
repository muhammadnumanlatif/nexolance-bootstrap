'use client';

import Link from 'next/link';
import { Breadcrumb as BSBreadcrumb } from 'react-bootstrap';

interface BreadcrumbItem {
    name: string;
    url: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
    return (
        <div className="breadcrumb-navigation">
            <BSBreadcrumb>
                {items.map((item, index) => (
                    <BSBreadcrumb.Item
                        key={index}
                        active={index === items.length - 1}
                        linkAs={Link}
                        href={index !== items.length - 1 ? item.url : undefined}
                    >
                        {item.name}
                    </BSBreadcrumb.Item>
                ))}
            </BSBreadcrumb>
        </div>
    );
}
