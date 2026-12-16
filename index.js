const onClickAdd = () => {
  //テキストボックスの値を取得し、初期化する
  const inputText = document.getElementById("add-text").value 
  document.getElementById("add-text").value = ""

  //未完了リストに追加
  createIncompleteTodo(inputText)
}


//渡された引数をもとにTODOを作成する関数
const createIncompleteTodo = (todo) => {
  //li生成
  const li = document.createElement("li")

  //div生成
  const div = document.createElement("div")

  //p生成
  const p = document.createElement("p")
  div.className = "list-row"
  p.className = "todo-item"
  p.innerText = todo

  //button生成
  const completeButton = document.createElement("button")
  completeButton.innerText = "完了"
  completeButton.addEventListener("click", () => {
    /*
     *押された完了ボタンの親にあるliタグを完了リストに追加（※ただし完了ボタンと削除ボタンは削除する）
    */
   //完了ボタンと削除ボタンを削除
    const moveTarget = completeButton.closest("li")
    completeButton.nextElementSibling.remove()
    completeButton.remove()

    
    //戻すボタンを生成し、適切な場所に配置
    const backButton = document.createElement("button")
    backButton.innerText = "戻す"
    moveTarget.firstElementChild.appendChild(backButton)
    backButton.addEventListener("click", (todo) => {
      //TODOの内容を取得し、未完了リストに追加
      const todoText = backButton.previousElementSibling.innerText
      createIncompleteTodo(todoText)
      //押された戻すボタンの親にあるliタグを削除
      backButton.closest("li").remove()
    })

    //完了タスクに移動
    document.getElementById("complete-list").appendChild(moveTarget)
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

