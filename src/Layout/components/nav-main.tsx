import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Button } from "@/components/ui/button";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

interface MenuProps {
  items: {
    title: string;
    path?: string;
    icon?: React.ReactNode;
    children?: { title: string; path: string }[];
  }[];
}

export function NavMain({ items }: MenuProps) {
  const [open, setOpen] = useState<string | null>(null);
  const location = useLocation();
  const activePath = location.pathname;
  useEffect(() => {
    const active = items.find((c) =>
      c.children?.some((child) => child.path === activePath)
    );
    if (active) setOpen(active.title);
  }, []);

  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item, idx) =>
          item.children && item.children.length > 0 ? (
            <Collapsible
              key={idx}
              asChild
              className="group/collapsible"
              open={open === item.title}
              onOpenChange={(open) => setOpen(open ? item.title : null)}
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={{
                      side: "right",
                      children: (
                        <div className="flex flex-col gap-1 min-w-[130px]">
                          {item.children?.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className="text-sm text-white transition-colors"
                            >
                              <Button className="justify-start hover:bg-none">
                                {child.title}
                              </Button>
                            </Link>
                          ))}
                        </div>
                      ),
                    }}
                  >
                    <span className="h-full w-fit">{item.icon}</span>
                    <span className="text-[14px]">
                      {item.title}
                    </span>
                    <ChevronRight className="ml-auto text-[#69757A] transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub className="my-2">
                    {item.children.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={subItem.path === location.pathname}
                        >
                          <Link
                            to={subItem.path}
                            className="flex items-center gap-2 mb-1"
                          >
                            <span className="text-sm !whitespace-normal leading-[1.2]">
                              {subItem.title}
                            </span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={item.path === location.pathname}
              >
                <Link to={item?.path || ""} className="flex items-center gap-2">
                  <span className="h-full w-fit">{item.icon}</span>
                  <span className="text-[14px]">
                    {item.title}
                  </span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
