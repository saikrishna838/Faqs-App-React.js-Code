// Write your code here.
import {Component} from 'react'
import './index.css'

const plusIconUrl = 'https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png'
const minusIconUrl = 'https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png'

class FaqItem extends Component {
  state = {isAnswerVisible: false}

  toggleAnswer = () => {
    this.setState(prevState => ({isAnswerVisible: !prevState.isAnswerVisible}))
  }

  render() {
    const {faqData} = this.props
    const {questionText, answerText} = faqData
    const {isAnswerVisible} = this.state

    const iconUrl = isAnswerVisible ? minusIconUrl : plusIconUrl
    const iconAlt = isAnswerVisible ? 'minus' : 'plus'

    return (
      <li className="faq-item">
        <div className="question-section">
          <h1 className="question-heading">{questionText}</h1>
          <button className="toggle-button" onClick={this.toggleAnswer}>
            <img src={iconUrl} alt={iconAlt} className="icon" />
          </button>
        </div>
        {isAnswerVisible && <p className="answer-text">{answerText}</p>}
      </li>
    )
  }
}

export default FaqItem
