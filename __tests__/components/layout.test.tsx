import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// Mock zustand store
vi.mock("@/store/useGradStore", () => ({
  useGradStore: () => ({
    data: {
      profile: { name: "홍길동", dept: "AI헬스케어융합학과" },
    },
  }),
}));

describe("Sidebar", () => {
  it("renders GradMate logo text", () => {
    render(<Sidebar />);
    expect(screen.getByText("GradMate")).toBeInTheDocument();
  });

  it("renders the G logo", () => {
    render(<Sidebar />);
    expect(screen.getByText("G")).toBeInTheDocument();
  });

  it("renders all 4 nav items", () => {
    render(<Sidebar />);
    expect(screen.getByText("개요")).toBeInTheDocument();
    expect(screen.getByText("이수현황")).toBeInTheDocument();
    expect(screen.getByText("공지")).toBeInTheDocument();
    expect(screen.getByText("설정")).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    render(<Sidebar />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
  });
});

describe("TopBar", () => {
  it("renders page title", () => {
    render(<TopBar />);
    expect(screen.getByText("개요")).toBeInTheDocument();
  });
});
