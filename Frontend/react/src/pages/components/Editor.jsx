import {useState, useEffect} from 'react';
import {useEditor, EditorContent} from '@tiptap/react';
// import {FloatingMenu, BubbleMenu} from '@tiptap/react/menus';
import StarterKit from '@tiptap/starter-kit';
import {TextStyleKit} from '@tiptap/extension-text-style'; {/* to get the collection of most common text styles */}
import {TaskList, TaskItem} from '@tiptap/extension-list'; {/* TaskList for ul tag and TaskItem for li tag */}
import EditorMenu from './EditorMenu';

export default function Editor({setDescription, contentArr = []}) {
    const editor = useEditor({
        extensions: [StarterKit, TextStyleKit, TaskList, TaskItem.configure({nested: true})], // define our extension array
        content: '', // initial content
        onUpdate({editor}) { // to get the content of tiptap editor on the useState hook
            setDescription(editor.getJSON());
        }
    });

    useEffect(() => {
        const loadAndSetContentFunc = () => {
            console.log('contentArr on editor: ' + JSON.stringify(contentArr));
            let boldC = '';
            let strikeC = '';
            if(contentArr.length > 0) {
                contentArr.map(m => {
                    if(m.type === 'bold'){
                        boldC = m.content;
                    }
                    else if(m.type === 'strike') {
                        strikeC = m.content; 
                    }
                })
            }
            console.log('bold: ' + boldC);
            console.log('strike: ' + strikeC);
            console.log('contentArr.length: ' + contentArr.length);
        
            const contentForEdit = contentArr.length > 0 && `
                <p><strong>${boldC}</strong></p>
                <p><s>${strikeC}</s></p>
            `;
        
            console.log('contentForEdit: ' + contentForEdit);

            editor.commands.setContent(contentForEdit);
        }

        loadAndSetContentFunc();
        console.log('called');
    }, [contentArr.length > 0]);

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