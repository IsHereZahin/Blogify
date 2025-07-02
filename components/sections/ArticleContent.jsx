// blog for dangerouslySetInnerHTML - https://stackoverflow.com/questions/37337289/react-js-set-innerhtml-vs-dangerouslysetinnerhtml

export default function ArticleContent({ description }) {
    return (
        <div
            className="article-content prose max-w-none"
            dangerouslySetInnerHTML={{ __html: description }}
        />
    );
}