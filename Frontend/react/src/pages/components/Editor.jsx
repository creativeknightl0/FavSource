import {useEditor, EditorContent} from '@tiptap/react';
// import {FloatingMenu, BubbleMenu} from '@tiptap/react/menus';
import StarterKit from '@tiptap/starter-kit';
import {TextStyleKit} from '@tiptap/extension-text-style'; {/* to get the collection of most common text styles */}
import {TaskList, TaskItem} from '@tiptap/extension-list'; {/* TaskList for ul tag and TaskItem for li tag */}
import EditorMenu from './EditorMenu';

export default function Editor({setDescription, contentArr}) {
    console.log('description on editor: ' + JSON.stringify(contentArr));
    let boldC = '';
    let strikeC = '';
    contentArr.map(m => {
        if(m.type === 'bold'){
            boldC = m.content;
        }
        else if(m.type === 'strike') {
            strikeC = m.content; 
        }
    })
    console.log('bold: ' + boldC);
    console.log('strike: ' + strikeC);
    const editor = useEditor({
        extensions: [StarterKit, TextStyleKit, TaskList, TaskItem.configure({nested: true})], // define our extension array
        // initial content
        content: `
            <p><strong>${boldC}</strong></p>
            <p><s>${strikeC}</s></p>
        `,
        onUpdate({editor}) { // to get the content of tiptap editor on the useState hook
            setDescription(editor.getJSON());
        }
    })

    return (
        <div className='border p-4 flex flex-col gap-4'>
            <EditorMenu editor={editor} />
            {/* to show content on editor */}
            <EditorContent editor={editor} />
            {/* to show menu on empty text line */}
            {/* <FloatingMenu editor={editor}>This is the floating menu</FloatingMenu> */}
            {/* to show menu on selected text */}
            {/* <BubbleMenu editor={editor}>This is the bubble menu</BubbleMenu> */}
        </div>
    )
}