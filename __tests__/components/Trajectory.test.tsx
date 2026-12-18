import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Trajectory from '@/components/Trajectory'
import es from '@/content/es.json'
import ca from '@/content/ca.json'
import en from '@/content/en.json'

expect.extend(toHaveNoViolations)

describe('Trajectory Component', () => {
  it('renders title and three steps from content', () => {
    render(<Trajectory content={es.trajectory} />)
    expect(screen.getByRole('heading', { level: 2, name: es.trajectory.title })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Trajectory content={es.trajectory} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps 1:1 parity across languages', () => {
    for (const c of [ca, en]) {
      expect(c.trajectory.steps.map((s) => s.code)).toEqual(es.trajectory.steps.map((s) => s.code))
    }
  })
})
