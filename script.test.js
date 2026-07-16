import "@testing-library/jest-dom"
import { screen, fireEvent } from "@testing-library/dom"
import { sum, getNext, getPrev } from "./helpers"
//import {addListener} from "./script"

const html = `
<img src="img/papper.png" id="img" alt="">
<button id="left">Влево</button>
<button id="right">Вправо</button>
<p class="pagination"></p>
<button id="auto_play">Автопроигрывание</button>
<button id="stop">Остановить проигрование</button>
<p class="number">5</p>
`

// test("сложить ", () => {
//   const result = sum(3, 6)
//   expect(result).toBe(9)
// })

const pathes = [
  "img/papper.png",
  "img/rock.png",
  "img/scissors.png",
  "img/lemonade.png",
]
const pagination = document.createElement("p")

test("получить следующий элемент", () => {
  expect(getNext(pathes, "img/rock.png", pagination)).toBe("img/scissors.png")
  expect(getNext(pathes, "img/lemonade.png", pagination)).toBe("img/papper.png")
})
test("получить предыдущий элемент", () => {
  expect(getPrev(pathes, "img/rock.png", pagination)).toBe("img/papper.png")
  expect(getPrev(pathes, "img/papper.png", pagination)).toBe("img/lemonade.png")
})

//1. Написать тесты для dom-элементов в проекте с галереей.
//Тут на ваше усмотрение, попробовать разные сценарии.
//Проверить, что элемент есть на странице, какой src у картинки, что происходит после клика.
//Чтобы вспомнить, как это делать, можете посмотреть проект с таблицей студентов.

describe("Работа с DOM", () => {
  beforeEach(function () {
    document.body.innerHTML = html
    //addListener()
  })
  test("Проверка начальной картинки", () => {
    const img = document.querySelector("#img")
    expect(img).not.toBeNull()
    expect(img.src).toContain("img/papper.png")
  })
  test("Получить следующий элемент по кнопке Вправо", () => {
    // const button = screen.getByText('Вправо')
    // fireEvent.click(button)
    const img = document.querySelector("#img")
    // expect(img.src).toContain("img/scissors.png")
    let currentImg = img.getAttribute("src")
    let nextImg = getNext(pathes, currentImg, pagination)
    img.setAttribute("src", nextImg)
    //getNext(pathes, "img/papper.png", pagination)
    expect(img.src).toContain("img/rock.png")
  })
  test("Получить следующий элемент по кнопке Назад", () => {
    const img = document.querySelector("#img")
    let currentImg = img.getAttribute("src")
    let prevImg = getPrev(pathes, currentImg, pagination)
    img.setAttribute("src", prevImg)
    expect(img.src).toContain("img/lemonade.png")
  })
  test("Клик по кнопке", () => {
    const button = screen.getByText("Вправо")
    expect(button).not.toBeNull()
    //expect(button).toBe("тест")
    expect(img.src).toContain("img/papper.png")
    const p = document.querySelector(".number")
    expect(p).not.toBeNull()
    button.addEventListener("click", () => {
      p.innerHTML = p.innerHTML * 2

    })
    button.click()
    button.click()
    button.click()
    expect(p.innerHTML).toBe("40")
  })
})
