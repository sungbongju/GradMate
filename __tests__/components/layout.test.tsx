import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";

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
      profile: { name: "홍길동" },
    },
  }),
}));

describe("Header", () => {
  it("renders GradMate logo text", () => {
    render(<Header />);
    expect(screen.getByText("GradMate")).toBeInTheDocument();
  });

  it("renders the G logo", () => {
    render(<Header />);
    expect(screen.getByText("G")).toBeInTheDocument();
  });
});

describe("BottomNav", () => {
  it("renders all 4 tabs", () => {
    render(<BottomNav />);
    expect(screen.getByText("개요")).toBeInTheDocument();
    expect(screen.getByText("이수현황")).toBeInTheDocument();
    expect(screen.getByText("공지")).toBeInTheDocument();
    expect(screen.getByText("설정")).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    render(<BottomNav />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
  });
});
