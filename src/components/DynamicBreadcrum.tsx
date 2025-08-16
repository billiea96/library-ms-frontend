import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { DetailedHTMLProps, Fragment, HTMLAttributes } from "react";
import { List } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface DynamicBreadcrumProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> {
  items: BreadcrumbItem[];
}

export function DynamicBreadcrum({ items, ...props }: DynamicBreadcrumProps) {
  return (
    <Breadcrumb {...props}>
      <BreadcrumbList>
        {items.map((item, index, data) => (
          <Fragment key={index}>
            <BreadcrumbItem>
              {index === 0 && <List className="w-4 h-4" />}
              {index < data.length - 1 ? (
                <BreadcrumbLink asChild>
                  <Link href={item.href}>{item.label.toLocaleUpperCase()}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>
                  {item.label.toLocaleUpperCase()}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {index < data.length - 1 && <BreadcrumbSeparator />}
          </Fragment>
        ))}
        {/* <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/components">Components</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem> */}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
