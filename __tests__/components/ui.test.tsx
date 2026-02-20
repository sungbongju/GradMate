import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Tag } from "@/components/ui/Tag";
import { Bar } from "@/components/ui/Bar";
import { Card } from "@/components/ui/Card";
import { Btn } from "@/components/ui/Btn";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Div } from "@/components/ui/Div";

describe("Tag", () => {
  it("renders children text", () => {
    render(<Tag>공통필수</Tag>);
    expect(screen.getByText("공통필수")).toBeInTheDocument();
  });

  it("applies accent color variant", () => {
    render(<Tag color="accent">전공</Tag>);
    const tag = screen.getByText("전공");
    expect(tag).toBeInTheDocument();
  });
});

describe("Bar", () => {
  it("renders progress bar", () => {
    const { container } = render(<Bar v={50} max={100} />);
    const inner = container.querySelector("[data-testid='bar-fill']");
    expect(inner).toBeInTheDocument();
  });
});

describe("Card", () => {
  it("renders children", () => {
    render(<Card>카드 내용</Card>);
    expect(screen.getByText("카드 내용")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<Card className="p-4">내용</Card>);
    expect(container.firstChild).toHaveClass("p-4");
  });
});

describe("Btn", () => {
  it("renders and handles click", () => {
    let clicked = false;
    render(<Btn onClick={() => { clicked = true; }}>클릭</Btn>);
    fireEvent.click(screen.getByText("클릭"));
    expect(clicked).toBe(true);
  });

  it("renders accent variant", () => {
    render(<Btn variant="accent">저장</Btn>);
    expect(screen.getByText("저장")).toBeInTheDocument();
  });
});

describe("Modal", () => {
  it("does not render when closed", () => {
    render(<Modal open={false} onClose={() => {}} title="테스트">내용</Modal>);
    expect(screen.queryByText("테스트")).not.toBeInTheDocument();
  });

  it("renders when open", () => {
    render(<Modal open={true} onClose={() => {}} title="테스트 모달">모달 내용</Modal>);
    expect(screen.getByText("테스트 모달")).toBeInTheDocument();
    expect(screen.getByText("모달 내용")).toBeInTheDocument();
  });

  it("calls onClose when close button clicked", () => {
    let closed = false;
    render(<Modal open={true} onClose={() => { closed = true; }} title="닫기 테스트">내용</Modal>);
    const closeBtn = screen.getByLabelText("닫기");
    fireEvent.click(closeBtn);
    expect(closed).toBe(true);
  });
});

describe("Input", () => {
  it("renders with label", () => {
    render(<Input label="이름" />);
    expect(screen.getByText("이름")).toBeInTheDocument();
  });
});

describe("Select", () => {
  it("renders with label and options", () => {
    render(
      <Select label="학과">
        <option value="AI헬스케어융합학과">AI헬스케어융합학과</option>
      </Select>
    );
    expect(screen.getByText("학과")).toBeInTheDocument();
  });
});

describe("Div", () => {
  it("renders divider", () => {
    const { container } = render(<Div />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
