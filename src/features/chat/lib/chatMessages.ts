export type ChatSide = 'left' | 'right'

export type ChatMessage = {
  id: string
  side: ChatSide
  textKey:
    | 'chat.messages.question'
    | 'chat.messages.answer'
    | 'chat.messages.questionNumber'
    | 'chat.messages.answerNumber'
  appearAt: number
}

export const CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'question',
    side: 'right',
    textKey: 'chat.messages.question',
    appearAt: 0.06,
  },
  {
    id: 'answer',
    side: 'left',
    textKey: 'chat.messages.answer',
    appearAt: 0.24,
  },
  {
    id: 'questionNumber',
    side: 'right',
    textKey: 'chat.messages.questionNumber',
    appearAt: 0.44,
  },
  {
    id: 'answerNumber',
    side: 'left',
    textKey: 'chat.messages.answerNumber',
    appearAt: 0.62,
  },
]

export function getBubbleVisibility(progress: number, appearAt: number): number {
  const start = appearAt
  const end = appearAt + 0.14
  if (progress <= start) return 0
  if (progress >= end) return 1
  return (progress - start) / (end - start)
}

export function getCtaVisibility(progress: number): number {
  const start = 0.82
  const end = 0.95
  if (progress <= start) return 0
  if (progress >= end) return 1
  return (progress - start) / (end - start)
}
