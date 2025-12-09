import type { FormEvent, RefObject } from 'react'

type Props = {
  text: string
  setText: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  inputRef: RefObject<HTMLInputElement | null>
}

const TodoForm = ({ text, setText, onSubmit, inputRef }: Props) => {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Add a task, e.g. Submit report tomorrow !high #work"
        value={text}
        onChange={(e) => setText(e.target.value)}
        ref={inputRef}
      />
      <button type="submit" disabled={!text.trim()}>
        Add
      </button>
    </form>
  )
}

export default TodoForm

