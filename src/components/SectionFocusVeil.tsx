interface SectionFocusVeilProps {
  active: boolean
  onClear?: () => void
  zIndexClass?: string
  label?: string
}

/** Softens blurred sections while letting mouse click or keyboard activation restore full focus. */
export default function SectionFocusVeil({
  active,
  onClear,
  zIndexClass = 'z-20',
  label = 'Restore section focus',
}: SectionFocusVeilProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`section-focus-veil ${zIndexClass} ${active ? 'opacity-100' : 'opacity-0'}`}
      />
      {active && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label={label}
          className={`absolute inset-0 ${zIndexClass} h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:-outline-offset-4`}
        />
      )}
    </>
  )
}
