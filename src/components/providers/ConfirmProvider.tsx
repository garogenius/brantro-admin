"use client";

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { Modal, Button } from 'react-bootstrap'

type ConfirmOptions = {
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'primary'
}

type ConfirmContextValue = {
  confirm: (options?: ConfirmOptions) => Promise<boolean>
}

const ConfirmContext = createContext<ConfirmContextValue | undefined>(undefined)

export const ConfirmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false)
  const [opts, setOpts] = useState<ConfirmOptions>({})
  const [resolver, setResolver] = useState<((v: boolean) => void) | null>(null)

  const confirm = useCallback((options?: ConfirmOptions) => {
    setOpts(options || {})
    setOpen(true)
    return new Promise<boolean>((resolve) => {
      setResolver(() => resolve)
    })
  }, [])

  const handleClose = (result: boolean) => {
    setOpen(false)
    resolver?.(result)
    setResolver(null)
  }

  const value = useMemo(() => ({ confirm }), [confirm])

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <Modal show={open} onHide={() => handleClose(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{opts.title || 'Are you sure?'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {opts.message || 'This action cannot be undone.'}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={() => handleClose(false)}>
            {opts.cancelText || 'Cancel'}
          </Button>
          <Button
            variant={opts.variant === 'danger' ? 'danger' : 'primary'}
            onClick={() => handleClose(true)}
          >
            {opts.confirmText || 'Confirm'}
          </Button>
        </Modal.Footer>
      </Modal>
    </ConfirmContext.Provider>
  )
}

export const useConfirmContext = () => {
  const ctx = useContext(ConfirmContext)
  if (!ctx) throw new Error('useConfirmContext must be used within ConfirmProvider')
  return ctx
}
