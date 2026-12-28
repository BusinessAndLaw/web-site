import InnerPage from '../InnerPage'
import Showcase from './Showcase'
import './showcase.css'
export const metadata = { title: 'Дизайн-система БИП', robots: { index: false, follow: false } }
export default function DesignSystem() {
  return (
    <InnerPage>
      <Showcase />
    </InnerPage>
  )
}
