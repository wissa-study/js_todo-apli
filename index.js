const onClickAdd = () => {
  //テキストボックスの値を取得し、初期化する
  const inputText = document.getElementById("add-text").value 
  document.getElementById("add-text").value = ""

  //li生成
  const li = document.createElement("li")

  //div生成
  const div = document.createElement("div")

  //p生成
  const p = document.createElement("p")
  div.className = "list-row"
  p.className = "todo-item"
  p.innerText = inputText

  //button生成
  const completeButton = document.createElement("button")
  completeButton.innerText = "完了"
  completeButton.addEventListener("click", () => {
    alert("完了")
  })

  const deleteButton = document.createElement("button")
  deleteButton.innerText = "削除"
  deleteButton.addEventListener("click", () => {
    //押された削除ボタンの親にあるliタグを削除
    const deleteTarget = deleteButton.closest("li")
    document.getElementById("incomplete-list").removeChild(deleteTarget)
  })

  //liタグの子要素に各要素を設定
  div.appendChild(p)
  div.appendChild(completeButton)
  div.appendChild(deleteButton)
  li.appendChild(div)

  //未完了リストに追加
  document.getElementById("incomplete-list").appendChild(li)
}

document.getElementById("add-button").addEventListener("click", onClickAdd)

