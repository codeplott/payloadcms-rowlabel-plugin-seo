'use client'

import { useRowLabel } from '@payloadcms/ui'

type Row = { label?: string }

export const LinkRowLabel = () => {
  const { data } = useRowLabel<Row>()
  return <span>{data.label || 'Untitled link'}</span>
}
