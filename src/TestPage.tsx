import './TestPage.css'

function TestPage() {
  return (
    <main className="test-page">
      <p className="test-page__eyebrow">
        <a href="/">← 返回首页</a>
      </p>
      <h1>测试页</h1>
      <p className="test-page__lead">
        这是一个随便写写的 /test 页面，用来确认路由和部署是否正常。
      </p>
      <p>
        像素会飘，参数可以调，鼠标靠近的时候点阵还会躲开——首页那套动效挺好玩的。这边什么都没有，就几段文案占个位子。
      </p>
      <p>
        如果你碰巧点开了这个地址：hello，这里什么都没坏，真的只是测试。
      </p>
    </main>
  )
}

export default TestPage
