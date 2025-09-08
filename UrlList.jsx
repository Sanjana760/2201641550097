import UrlItem from './UrlItem'

function UrlList({ urls }) {
  if (urls.length === 0) return <p>No URLs shortened yet.</p>
  return (
    <ul className="url-list">
      {urls.map((item, idx) => (
        <UrlItem key={idx} originalUrl={item.originalUrl} shortUrl={item.shortUrl} />
      ))}
    </ul>
  )
}

export default UrlList
