[**SDS - API Reference**](../../../README.md)

***

[SDS - API Reference](../../../README.md) / [ui/primitives](../README.md) / DialogButtonProps

# Interface: DialogButtonProps

Defined in: [src/ui/primitives/Dialog/Dialog.tsx:50](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Dialog/Dialog.tsx#L50)

## Extends

- [`DialogProps`](../type-aliases/DialogProps.md).`Omit`\<[`DialogTriggerProps`](../type-aliases/DialogTriggerProps.md), `"children"`\>

## Properties

### role?

> `optional` **role**: `"alertdialog"` \| `"dialog"`

Defined in: node\_modules/@react-types/dialog/src/index.d.ts:62

The accessibility role for the dialog.

#### Default

```ts
'dialog'
```

#### Inherited from

`DialogProps.role`

***

### isOpen?

> `optional` **isOpen**: `boolean`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:111

Whether the overlay is open by default (controlled).

#### Inherited from

`Omit.isOpen`

***

### defaultOpen?

> `optional` **defaultOpen**: `boolean`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:113

Whether the overlay is open by default (uncontrolled).

#### Inherited from

`Omit.defaultOpen`

***

### onOpenChange()?

> `optional` **onOpenChange**: (`isOpen`) => `void`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:115

Handler that is called when the overlay's open state changes.

#### Parameters

##### isOpen

`boolean`

#### Returns

`void`

#### Inherited from

`Omit.onOpenChange`

***

### aria-label?

> `optional` **aria-label**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:37

Defines a string value that labels the current element.

#### Inherited from

`DialogProps.aria-label`

***

### aria-labelledby?

> `optional` **aria-labelledby**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:42

Identifies the element (or elements) that labels the current element.

#### Inherited from

`DialogProps.aria-labelledby`

***

### aria-describedby?

> `optional` **aria-describedby**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:47

Identifies the element (or elements) that describes the object.

#### Inherited from

`DialogProps.aria-describedby`

***

### aria-details?

> `optional` **aria-details**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:52

Identifies the element (or elements) that provide a detailed, extended description for the object.

#### Inherited from

`DialogProps.aria-details`

***

### id?

> `optional` **id**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:69

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

#### Inherited from

`DialogProps.id`

***

### dir?

> `optional` **dir**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:247

#### Inherited from

`DialogProps.dir`

***

### lang?

> `optional` **lang**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:248

#### Inherited from

`DialogProps.lang`

***

### hidden?

> `optional` **hidden**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:249

#### Inherited from

`DialogProps.hidden`

***

### inert?

> `optional` **inert**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:250

#### Inherited from

`DialogProps.inert`

***

### translate?

> `optional` **translate**: `"yes"` \| `"no"`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:251

#### Inherited from

`DialogProps.translate`

***

### onClick?

> `optional` **onClick**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:267

#### Inherited from

`DialogProps.onClick`

***

### onClickCapture?

> `optional` **onClickCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:268

#### Inherited from

`DialogProps.onClickCapture`

***

### onAuxClick?

> `optional` **onAuxClick**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:269

#### Inherited from

`DialogProps.onAuxClick`

***

### onAuxClickCapture?

> `optional` **onAuxClickCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:270

#### Inherited from

`DialogProps.onAuxClickCapture`

***

### onContextMenu?

> `optional` **onContextMenu**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:271

#### Inherited from

`DialogProps.onContextMenu`

***

### onContextMenuCapture?

> `optional` **onContextMenuCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:272

#### Inherited from

`DialogProps.onContextMenuCapture`

***

### onDoubleClick?

> `optional` **onDoubleClick**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:273

#### Inherited from

`DialogProps.onDoubleClick`

***

### onDoubleClickCapture?

> `optional` **onDoubleClickCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:274

#### Inherited from

`DialogProps.onDoubleClickCapture`

***

### onMouseDown?

> `optional` **onMouseDown**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:275

#### Inherited from

`DialogProps.onMouseDown`

***

### onMouseDownCapture?

> `optional` **onMouseDownCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:276

#### Inherited from

`DialogProps.onMouseDownCapture`

***

### onMouseEnter?

> `optional` **onMouseEnter**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:277

#### Inherited from

`DialogProps.onMouseEnter`

***

### onMouseLeave?

> `optional` **onMouseLeave**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:278

#### Inherited from

`DialogProps.onMouseLeave`

***

### onMouseMove?

> `optional` **onMouseMove**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:279

#### Inherited from

`DialogProps.onMouseMove`

***

### onMouseMoveCapture?

> `optional` **onMouseMoveCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:280

#### Inherited from

`DialogProps.onMouseMoveCapture`

***

### onMouseOut?

> `optional` **onMouseOut**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:281

#### Inherited from

`DialogProps.onMouseOut`

***

### onMouseOutCapture?

> `optional` **onMouseOutCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:282

#### Inherited from

`DialogProps.onMouseOutCapture`

***

### onMouseOver?

> `optional` **onMouseOver**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:283

#### Inherited from

`DialogProps.onMouseOver`

***

### onMouseOverCapture?

> `optional` **onMouseOverCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:284

#### Inherited from

`DialogProps.onMouseOverCapture`

***

### onMouseUp?

> `optional` **onMouseUp**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:285

#### Inherited from

`DialogProps.onMouseUp`

***

### onMouseUpCapture?

> `optional` **onMouseUpCapture**: `MouseEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:286

#### Inherited from

`DialogProps.onMouseUpCapture`

***

### onTouchCancel?

> `optional` **onTouchCancel**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:289

#### Inherited from

`DialogProps.onTouchCancel`

***

### onTouchCancelCapture?

> `optional` **onTouchCancelCapture**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:290

#### Inherited from

`DialogProps.onTouchCancelCapture`

***

### onTouchEnd?

> `optional` **onTouchEnd**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:291

#### Inherited from

`DialogProps.onTouchEnd`

***

### onTouchEndCapture?

> `optional` **onTouchEndCapture**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:292

#### Inherited from

`DialogProps.onTouchEndCapture`

***

### onTouchMove?

> `optional` **onTouchMove**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:293

#### Inherited from

`DialogProps.onTouchMove`

***

### onTouchMoveCapture?

> `optional` **onTouchMoveCapture**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:294

#### Inherited from

`DialogProps.onTouchMoveCapture`

***

### onTouchStart?

> `optional` **onTouchStart**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:295

#### Inherited from

`DialogProps.onTouchStart`

***

### onTouchStartCapture?

> `optional` **onTouchStartCapture**: `TouchEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:296

#### Inherited from

`DialogProps.onTouchStartCapture`

***

### onPointerDown?

> `optional` **onPointerDown**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:299

#### Inherited from

`DialogProps.onPointerDown`

***

### onPointerDownCapture?

> `optional` **onPointerDownCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:300

#### Inherited from

`DialogProps.onPointerDownCapture`

***

### onPointerMove?

> `optional` **onPointerMove**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:301

#### Inherited from

`DialogProps.onPointerMove`

***

### onPointerMoveCapture?

> `optional` **onPointerMoveCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:302

#### Inherited from

`DialogProps.onPointerMoveCapture`

***

### onPointerUp?

> `optional` **onPointerUp**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:303

#### Inherited from

`DialogProps.onPointerUp`

***

### onPointerUpCapture?

> `optional` **onPointerUpCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:304

#### Inherited from

`DialogProps.onPointerUpCapture`

***

### onPointerCancel?

> `optional` **onPointerCancel**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:305

#### Inherited from

`DialogProps.onPointerCancel`

***

### onPointerCancelCapture?

> `optional` **onPointerCancelCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:306

#### Inherited from

`DialogProps.onPointerCancelCapture`

***

### onPointerEnter?

> `optional` **onPointerEnter**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:307

#### Inherited from

`DialogProps.onPointerEnter`

***

### onPointerLeave?

> `optional` **onPointerLeave**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:308

#### Inherited from

`DialogProps.onPointerLeave`

***

### onPointerOver?

> `optional` **onPointerOver**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:309

#### Inherited from

`DialogProps.onPointerOver`

***

### onPointerOverCapture?

> `optional` **onPointerOverCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:310

#### Inherited from

`DialogProps.onPointerOverCapture`

***

### onPointerOut?

> `optional` **onPointerOut**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:311

#### Inherited from

`DialogProps.onPointerOut`

***

### onPointerOutCapture?

> `optional` **onPointerOutCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:312

#### Inherited from

`DialogProps.onPointerOutCapture`

***

### onGotPointerCapture?

> `optional` **onGotPointerCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:313

#### Inherited from

`DialogProps.onGotPointerCapture`

***

### onGotPointerCaptureCapture?

> `optional` **onGotPointerCaptureCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:314

#### Inherited from

`DialogProps.onGotPointerCaptureCapture`

***

### onLostPointerCapture?

> `optional` **onLostPointerCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:315

#### Inherited from

`DialogProps.onLostPointerCapture`

***

### onLostPointerCaptureCapture?

> `optional` **onLostPointerCaptureCapture**: `PointerEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:316

#### Inherited from

`DialogProps.onLostPointerCaptureCapture`

***

### onScroll?

> `optional` **onScroll**: `UIEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:319

#### Inherited from

`DialogProps.onScroll`

***

### onScrollCapture?

> `optional` **onScrollCapture**: `UIEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:320

#### Inherited from

`DialogProps.onScrollCapture`

***

### onWheel?

> `optional` **onWheel**: `WheelEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:323

#### Inherited from

`DialogProps.onWheel`

***

### onWheelCapture?

> `optional` **onWheelCapture**: `WheelEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:324

#### Inherited from

`DialogProps.onWheelCapture`

***

### onAnimationStart?

> `optional` **onAnimationStart**: `AnimationEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:327

#### Inherited from

`DialogProps.onAnimationStart`

***

### onAnimationStartCapture?

> `optional` **onAnimationStartCapture**: `AnimationEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:328

#### Inherited from

`DialogProps.onAnimationStartCapture`

***

### onAnimationEnd?

> `optional` **onAnimationEnd**: `AnimationEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:329

#### Inherited from

`DialogProps.onAnimationEnd`

***

### onAnimationEndCapture?

> `optional` **onAnimationEndCapture**: `AnimationEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:330

#### Inherited from

`DialogProps.onAnimationEndCapture`

***

### onAnimationIteration?

> `optional` **onAnimationIteration**: `AnimationEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:331

#### Inherited from

`DialogProps.onAnimationIteration`

***

### onAnimationIterationCapture?

> `optional` **onAnimationIterationCapture**: `AnimationEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:332

#### Inherited from

`DialogProps.onAnimationIterationCapture`

***

### onTransitionCancel?

> `optional` **onTransitionCancel**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:335

#### Inherited from

`DialogProps.onTransitionCancel`

***

### onTransitionCancelCapture?

> `optional` **onTransitionCancelCapture**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:336

#### Inherited from

`DialogProps.onTransitionCancelCapture`

***

### onTransitionEnd?

> `optional` **onTransitionEnd**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:337

#### Inherited from

`DialogProps.onTransitionEnd`

***

### onTransitionEndCapture?

> `optional` **onTransitionEndCapture**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:338

#### Inherited from

`DialogProps.onTransitionEndCapture`

***

### onTransitionRun?

> `optional` **onTransitionRun**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:339

#### Inherited from

`DialogProps.onTransitionRun`

***

### onTransitionRunCapture?

> `optional` **onTransitionRunCapture**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:340

#### Inherited from

`DialogProps.onTransitionRunCapture`

***

### onTransitionStart?

> `optional` **onTransitionStart**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:341

#### Inherited from

`DialogProps.onTransitionStart`

***

### onTransitionStartCapture?

> `optional` **onTransitionStartCapture**: `TransitionEventHandler`\<`HTMLElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:342

#### Inherited from

`DialogProps.onTransitionStartCapture`

***

### className?

> `optional` **className**: `string`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:31

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.

#### Inherited from

`DialogProps.className`

***

### style?

> `optional` **style**: `CSSProperties`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:33

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element.

#### Inherited from

`DialogProps.style`

***

### slot?

> `optional` **slot**: `string` \| `null`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:84

A slot name for the component. Slots allow the component to receive props from a parent component.
An explicit `null` value indicates that the local props completely override all props received from a parent.

#### Inherited from

`DialogProps.slot`

***

### children?

> `optional` **children**: `ReactNode` \| (`opts`) => `ReactNode`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1469

Children of the dialog. A function may be provided to access a function to close the dialog.

#### Inherited from

`DialogProps.children`

***

### type?

> `optional` **type**: `"sheet"` \| `"card"`

Defined in: [src/ui/primitives/Dialog/Dialog.tsx:25](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Dialog/Dialog.tsx#L25)

#### Inherited from

`DialogProps.type`

***

### label

> **label**: `string`

Defined in: [src/ui/primitives/Dialog/Dialog.tsx:53](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Dialog/Dialog.tsx#L53)

***

### variant?

> `optional` **variant**: `ButtonVariant`

Defined in: [src/ui/primitives/Dialog/Dialog.tsx:54](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Dialog/Dialog.tsx#L54)

***

### icon?

> `optional` **icon**: `ReactNode`

Defined in: [src/ui/primitives/Dialog/Dialog.tsx:55](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Dialog/Dialog.tsx#L55)
