
function UrlItem({ originalUrl, shortUrl }) {
  return (
    <li className="url-item">
      <div>
        <span>Original: </span>
        <a href={originalUrl} target="_blank" rel="noopener noreferrer">{originalUrl}</a>
      </div>
      <div>
        <span>Short: </span>
        <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
      </div>
    </li>
  )
}

export default UrlItem