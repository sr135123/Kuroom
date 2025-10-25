function CharacterEditorPage() {
  return (
    <div>
      <h1>Create/Edit Character</h1>
      <form>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" />
        </div>
        <div>
          <label htmlFor="cover-image">Cover Image:</label>
          <input type="file" id="cover-image" />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea id="description"></textarea>
        </div>
        <div>
          <label htmlFor="prompt">Prompt:</label>
          <textarea id="prompt"></textarea>
        </div>
        <div>
          <label>
            <input type="radio" name="visibility" value="public" /> Public
          </label>
          <label>
            <input type="radio" name="visibility" value="private" /> Private
          </label>
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default CharacterEditorPage;
