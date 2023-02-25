import View from "./View";
import icons from "../../img/icons.svg";
import previewView from "./previewView";

class ResultView extends View {
  _parentElement = document.querySelector(".results");
  _errorMessage = "No recipe found with that name, Please try anther one!";
  _message = "";

  _generateMarkup() {
    return this._data.map((result) => previewView.render(result, false)).join();
  }
}

export default new ResultView();
