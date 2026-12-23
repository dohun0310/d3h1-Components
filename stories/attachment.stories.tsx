import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  CircleAlertIcon,
  FileTextIcon,
  RotateCwIcon,
  XIcon,
} from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"

const timetableSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#f4f4f5" />
  <rect x="6" y="8" width="14" height="20" rx="3" fill="#ffb85f" />
  <rect x="25" y="20" width="14" height="16" rx="3" fill="#33c2de" />
  <rect x="44" y="10" width="14" height="24" rx="3" fill="#a97fff" />
  <rect x="6" y="36" width="14" height="18" rx="3" fill="#6bd88e" />
  <rect x="44" y="40" width="14" height="14" rx="3" fill="#ff6e6e" />
</svg>`

/** 시간표 캡처 대신 쓰는 그림. 네트워크 없이도 보이도록 데이터 URL로 넣는다. */
const timetableImage =
  "data:image/svg+xml," + encodeURIComponent(timetableSvg.trim())

const files = [
  { name: "이력서.pdf", description: "PDF · 248KB" },
  { name: "포트폴리오.pdf", description: "PDF · 3.4MB" },
  { name: "성적증명서.pdf", description: "PDF · 512KB" },
  { name: "자기소개서.docx", description: "DOCX · 36KB" },
]

const meta = {
  title: "Components/Attachment",
  component: Attachment,
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm", "xs"],
    },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    state: {
      control: "select",
      options: ["idle", "uploading", "processing", "error", "done"],
    },
  },
} satisfies Meta<typeof Attachment>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>이력서.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 248KB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="첨부 삭제">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
}

export const States: Story = {
  render: (args) => (
    <div className="flex w-72 flex-col gap-3">
      <Attachment {...args} state="idle" className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>강의계획서.pdf</AttachmentTitle>
          <AttachmentDescription>업로드 대기 중</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} state="uploading" className="w-full">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>강의계획서.pdf</AttachmentTitle>
          <AttachmentDescription>업로드 중 · 64%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="업로드 취소">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment {...args} state="processing" className="w-full">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>강의계획서.pdf</AttachmentTitle>
          <AttachmentDescription>과목 정보를 읽는 중</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} state="error" className="w-full">
        <AttachmentMedia>
          <CircleAlertIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>강의계획서.pdf</AttachmentTitle>
          <AttachmentDescription>
            10MB가 넘는 파일은 올릴 수 없습니다
          </AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="다시 시도">
            <RotateCwIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment {...args} state="done" className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>강의계획서.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.2MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="첨부 삭제">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <Attachment {...args} size="default">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>이력서.pdf</AttachmentTitle>
          <AttachmentDescription>기본</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} size="sm">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>이력서.pdf</AttachmentTitle>
          <AttachmentDescription>작게</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args} size="xs">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>이력서.pdf</AttachmentTitle>
          <AttachmentDescription>아주 작게</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <div className="flex items-start gap-3">
      <Attachment {...args}>
        <AttachmentMedia variant="image">
          <img src={timetableImage} alt="1안 시간표" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>시간표_1안.png</AttachmentTitle>
          <AttachmentDescription>PNG · 312KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction variant="secondary" aria-label="첨부 삭제">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment {...args}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>강의계획서.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.2MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment {...args}>
        <AttachmentMedia variant="image">
          <img src={timetableImage} alt="2안 시간표" />
        </AttachmentMedia>
      </Attachment>
    </div>
  ),
}

export const Group: Story = {
  render: (args) => (
    <div className="w-96">
      <AttachmentGroup>
        {files.map((file) => (
          <Attachment key={file.name} {...args}>
            <AttachmentTrigger aria-label={`${file.name} 열기`} />
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{file.name}</AttachmentTitle>
              <AttachmentDescription>{file.description}</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label={`${file.name} 삭제`}>
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))}
      </AttachmentGroup>
    </div>
  ),
}
