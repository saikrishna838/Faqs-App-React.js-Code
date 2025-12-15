// Write your code here.
import FaqItem from '../FaqItem'
import './index.css'

const Faqs = ({faqsList}) => (
  <div className="faqs-container">
    <ul className="faqs-list">
      {faqsList.map(eachFaq => (
        <FaqItem key={eachFaq.id} faqData={eachFaq} />
      ))}
    </ul>
  </div>
)

export default Faqs
