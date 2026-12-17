import Icon from './Icon'
import { LINKS, writeEmailLink } from '../links'

// Aviso que aparece depois do clique no e-mail. `status`: null, 'copied' ou 'failed'.
export default function EmailToast({ t, status }) {
  return (
    <div className="toast-area" role="status">
      {status && (
        <div className="toast">
          <span className="toast-icon"><Icon name={status === 'copied' ? 'check' : 'mail'} size={16} /></span>
          <span className="toast-text">
            <strong>{status === 'copied' ? t.emailCopied : t.emailCopyFailed}</strong>
            <span>{LINKS.email}</span>
          </span>
          <a className="text-link" href={writeEmailLink()} target="_blank" rel="noopener">
            {t.emailWrite} <Icon name="external" size={15} />
          </a>
        </div>
      )}
    </div>
  )
}
