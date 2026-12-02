import {useState, useEffect} from 'react';
import {useEditor, EditorContent} from '@tiptap/react';
// import {FloatingMenu, BubbleMenu} from '@tiptap/react/menus';
import StarterKit from '@tiptap/starter-kit';
import {TextStyleKit} from '@tiptap/extension-text-style'; {/* to get the collection of most common text styles */}
import {TaskList, TaskItem} from '@tiptap/extension-list'; {/* TaskList for ul tag and TaskItem for li tag */}
import EditorMenu from './EditorMenu';

export default function Editor({setDescription, contentArr = [], isEditMode = false}) {
    const editor = useEditor({
        extensions: [StarterKit, TextStyleKit, TaskList, TaskItem.configure({nested: true})], // define our extension array
        content: '', // initial content
        onUpdate({editor}) { // to get the content of tiptap editor on the useState hook
            if(isEditMode === true) {
                setDescription(editor.getJSON().content);
            }
            else {
                setDescription(editor.getJSON());
            }
        }
    });

    useEffect(() => {
        const loadAndSetContentFunc = () => {
            console.log('contentArr on editor: ' + JSON.stringify(contentArr));
            let paragraph = '';
            let blockquote = '';
            let codeBlock = ''; 
            let h1 = ''; 
            let h2 = ''; 
            let h3 = ''; 
            let h4 = ''; 
            let h5 = ''; 
            let h6 = '';
            let bold = '';
            let italic = '';
            let strike = '';
            let code = '';
            let bulletList = '';
            let orderedList = [];
            let taskList = [];
            let horizontalRule = false;
            let hardBreak = false;
            let editorContent = [];
            if(contentArr.length > 0) {
                contentArr.map(m => {
                    if(m.type === 'paragraph') {
                        paragraph = m.content;
                        editorContent.push(`<p>${paragraph}</p>`);
                    }
                    else if(m.type === 'blockquote') {
                        blockquote = m.content;
                        editorContent.push(`<blockquote>${blockquote}</blockquote>`);
                    }
                    else if(m.type === 'codeBlock') {
                        codeBlock = m.content;
                        editorContent.push(`<pre><code>${codeBlock}</code></pre>`);
                    }
                    else if(m.type === 'h1') {
                        h1 = m.content;
                        editorContent.push(`<h1>${h1}</h1>`);
                    }
                    else if(m.type === 'h2') {
                        h2 = m.content;
                        editorContent.push(`<h2>${h2}</h2>`);
                    }
                    else if(m.type === 'h3') {
                        h3 = m.content;
                        editorContent.push(`<h3>${h3}</h3>`);
                    }
                    else if(m.type === 'h4') {
                        h4 = m.content;
                        editorContent.push(`<h4>${h4}</h4>`);
                    }
                    else if(m.type === 'h5') {
                        h5 = m.content;
                        editorContent.push(`<h5>${h5}</h5>`);
                    }
                    else if(m.type === 'h6') {
                        h6 = m.content;
                        editorContent.push(`<h6>${h6}</h6>`);
                    }
                    else if(m.type === 'bold'){
                        bold = m.content;
                        editorContent.push(`<p><strong>${bold}</strong></p>`);
                    }
                    else if(m.type === 'italic') {
                        italic = m.content;
                        editorContent.push(`<p><em>${italic}</em></p>`);
                    }
                    else if(m.type === 'strike') {
                        strike = m.content; 
                        editorContent.push(`<p><s>${strike}</s></p>`);
                    }
                    else if(m.type === 'code') {
                        code = m.content;
                        editorContent.push(`<code>${code}</code>`);
                    }
                    else if(m.type === 'bulletList') {
                        bulletList = m.content; // for ex:- m.content = ['a', 'b', 'c']
                        if(bulletList[0]) {
                            editorContent.push(`<ul>`);
                        }
                        for(const bl of bulletList) {
                            editorContent.push(`<li>${bl}</li>`);
                        }
                        editorContent.push(`</ul>`);
                    }
                    else if(m.type === 'orderedList') {
                        orderedList = m.content;
                        if(orderedList[0]) {
                            editorContent.push(`<ol>`);
                        }
                        for(const ord of orderedList) {
                            editorContent.push(`<li>${ord}</li>`);
                        }
                        editorContent.push(`</ol>`);
                    }
                    // else if(m.type === 'taskList') {
                    //     taskList = m.content;
                    //     // if(taskList[0]) {
                    //     //     editorContent.push(`<ul>`);
                    //     // }
                    //     for(const tsk of taskList) {
                    //         editorContent.push(`
                    //             <ul data-type="taskList">
                    //             <li data-checked="false">
                    //                 <label contentedittable="false">
                    //                     <input aria-label="Task item checkbox" type="checkbox" >
                    //                     <span style="position: absolute; width: 1px; height: 1px; padding: 0px; margin: -1px; overflow: hidden; clip: rect(0px, 0px, 0px, 0px); white-space: nowrap; border: 0px;">
                    //                         'Task item checkbox'
                    //                     </span>
                    //                 </label>
                    //                 <div>
                    //                     <p>${tsk}</p>
                    //                 </div>
                    //             </li>
                    //             </ul>`
                    //         );
                    //     }
                    // }
                    else if(m.type === 'horizontalRule') {
                        horizontalRule = true;
                        editorContent.push(`<hr />`);
                    }
                    else if(m.type === 'hardBreak') {
                        hardBreak = true;
                        editorContent.push(`<br />`);
                    }
                })
            }

            const contentForEdit = contentArr.length > 0 && (
                editorContent.join('')
            )

            editor.commands.setContent(contentForEdit);
        }

        loadAndSetContentFunc();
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