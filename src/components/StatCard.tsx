"use client";

import { Card, CardFooter, CardHeader } from 'react-bootstrap'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

type StatCardProps = {
  title: string
  value: number
  icon: string
}

const StatCard = ({ title, value, icon }: StatCardProps) => (
  <Card>
    <CardHeader className="border-0">
      <div className="d-flex align-items-center gap-2">
        <div className="avatar-md bg-primary bg-opacity-10 rounded flex-centered">
          <IconifyIcon icon={icon} width={32} height={32} className="fs-32 text-primary" />
        </div>
        <h4 className="mb-0">{title}</h4>
      </div>
    </CardHeader>
    <CardFooter className="border-0">
      <p className="text-muted fw-medium fs-22 mb-0">{value ?? 0}</p>
    </CardFooter>
  </Card>
)

export default StatCard
