[**SDS - API Reference**](../../../README.md)

***

[SDS - API Reference](../../../README.md) / [ui/primitives](../README.md) / MenuButtonProps

# Interface: MenuButtonProps\<T\>

Defined in: [src/ui/primitives/Menu/Menu.tsx:41](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Menu/Menu.tsx#L41)

## Extends

- `MenuProps`\<`T`\>.`Omit`\<`RACMenuTriggerProps`, `"children"`\>

## Type Parameters

### T

`T`

## Properties

### trigger?

> `optional` **trigger**: `MenuTriggerType`

Defined in: node\_modules/@react-types/menu/src/index.d.ts:24

How the menu is triggered.

#### Default

```ts
'press'
```

#### Inherited from

`Omit.trigger`

***

### autoFocus?

> `optional` **autoFocus**: `boolean` \| `FocusStrategy`

Defined in: node\_modules/@react-types/menu/src/index.d.ts:56

Where the focus should be set.

#### Inherited from

`RACMenuProps.autoFocus`

***

### shouldFocusWrap?

> `optional` **shouldFocusWrap**: `boolean`

Defined in: node\_modules/@react-types/menu/src/index.d.ts:58

Whether keyboard navigation is circular.

#### Inherited from

`RACMenuProps.shouldFocusWrap`

***

### onAction()?

> `optional` **onAction**: (`key`) => `void`

Defined in: node\_modules/@react-types/menu/src/index.d.ts:60

Handler that is called when an item is selected.

#### Parameters

##### key

`Key`

#### Returns

`void`

#### Inherited from

`RACMenuProps.onAction`

***

### onClose()?

> `optional` **onClose**: () => `void`

Defined in: node\_modules/@react-types/menu/src/index.d.ts:62

Handler that is called when the menu should close after selecting an item.

#### Returns

`void`

#### Inherited from

`RACMenuProps.onClose`

***

### escapeKeyBehavior?

> `optional` **escapeKeyBehavior**: `"none"` \| `"clearSelection"`

Defined in: node\_modules/@react-types/menu/src/index.d.ts:74

Whether pressing the escape key should clear selection in the menu or not.

Most experiences should not modify this option as it eliminates a keyboard user's ability to
easily clear selection. Only use if the escape key is being handled externally or should not
trigger selection clearing contextually.

#### Default

```ts
'clearSelection'
```

#### Inherited from

`RACMenuProps.escapeKeyBehavior`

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

### items?

> `optional` **items**: `Iterable`\<`T`, `any`, `any`\>

Defined in: node\_modules/@react-types/shared/src/collections.d.ts:62

Item objects in the collection.

#### Inherited from

`RACMenuProps.items`

***

### disabledKeys?

> `optional` **disabledKeys**: `Iterable`\<`Key`, `any`, `any`\>

Defined in: node\_modules/@react-types/shared/src/collections.d.ts:64

The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with.

#### Inherited from

`RACMenuProps.disabledKeys`

***

### aria-label?

> `optional` **aria-label**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:37

Defines a string value that labels the current element.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-label`](DialogButtonProps.md#aria-label)

***

### aria-labelledby?

> `optional` **aria-labelledby**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:42

Identifies the element (or elements) that labels the current element.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-labelledby`](DialogButtonProps.md#aria-labelledby)

***

### aria-describedby?

> `optional` **aria-describedby**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:47

Identifies the element (or elements) that describes the object.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-describedby`](DialogButtonProps.md#aria-describedby)

***

### aria-details?

> `optional` **aria-details**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:52

Identifies the element (or elements) that provide a detailed, extended description for the object.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`aria-details`](DialogButtonProps.md#aria-details)

***

### id?

> `optional` **id**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:69

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`id`](DialogButtonProps.md#id)

***

### dir?

> `optional` **dir**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:247

#### Inherited from

`RACMenuProps.dir`

***

### lang?

> `optional` **lang**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:248

#### Inherited from

`RACMenuProps.lang`

***

### hidden?

> `optional` **hidden**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:249

#### Inherited from

`RACMenuProps.hidden`

***

### inert?

> `optional` **inert**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:250

#### Inherited from

`RACMenuProps.inert`

***

### translate?

> `optional` **translate**: `"yes"` \| `"no"`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:251

#### Inherited from

`RACMenuProps.translate`

***

### onClick?

> `optional` **onClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:267

#### Inherited from

`RACMenuProps.onClick`

***

### onClickCapture?

> `optional` **onClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:268

#### Inherited from

`RACMenuProps.onClickCapture`

***

### onAuxClick?

> `optional` **onAuxClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:269

#### Inherited from

`RACMenuProps.onAuxClick`

***

### onAuxClickCapture?

> `optional` **onAuxClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:270

#### Inherited from

`RACMenuProps.onAuxClickCapture`

***

### onContextMenu?

> `optional` **onContextMenu**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:271

#### Inherited from

`RACMenuProps.onContextMenu`

***

### onContextMenuCapture?

> `optional` **onContextMenuCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:272

#### Inherited from

`RACMenuProps.onContextMenuCapture`

***

### onDoubleClick?

> `optional` **onDoubleClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:273

#### Inherited from

`RACMenuProps.onDoubleClick`

***

### onDoubleClickCapture?

> `optional` **onDoubleClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:274

#### Inherited from

`RACMenuProps.onDoubleClickCapture`

***

### onMouseDown?

> `optional` **onMouseDown**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:275

#### Inherited from

`RACMenuProps.onMouseDown`

***

### onMouseDownCapture?

> `optional` **onMouseDownCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:276

#### Inherited from

`RACMenuProps.onMouseDownCapture`

***

### onMouseEnter?

> `optional` **onMouseEnter**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:277

#### Inherited from

`RACMenuProps.onMouseEnter`

***

### onMouseLeave?

> `optional` **onMouseLeave**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:278

#### Inherited from

`RACMenuProps.onMouseLeave`

***

### onMouseMove?

> `optional` **onMouseMove**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:279

#### Inherited from

`RACMenuProps.onMouseMove`

***

### onMouseMoveCapture?

> `optional` **onMouseMoveCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:280

#### Inherited from

`RACMenuProps.onMouseMoveCapture`

***

### onMouseOut?

> `optional` **onMouseOut**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:281

#### Inherited from

`RACMenuProps.onMouseOut`

***

### onMouseOutCapture?

> `optional` **onMouseOutCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:282

#### Inherited from

`RACMenuProps.onMouseOutCapture`

***

### onMouseOver?

> `optional` **onMouseOver**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:283

#### Inherited from

`RACMenuProps.onMouseOver`

***

### onMouseOverCapture?

> `optional` **onMouseOverCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:284

#### Inherited from

`RACMenuProps.onMouseOverCapture`

***

### onMouseUp?

> `optional` **onMouseUp**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:285

#### Inherited from

`RACMenuProps.onMouseUp`

***

### onMouseUpCapture?

> `optional` **onMouseUpCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:286

#### Inherited from

`RACMenuProps.onMouseUpCapture`

***

### onTouchCancel?

> `optional` **onTouchCancel**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:289

#### Inherited from

`RACMenuProps.onTouchCancel`

***

### onTouchCancelCapture?

> `optional` **onTouchCancelCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:290

#### Inherited from

`RACMenuProps.onTouchCancelCapture`

***

### onTouchEnd?

> `optional` **onTouchEnd**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:291

#### Inherited from

`RACMenuProps.onTouchEnd`

***

### onTouchEndCapture?

> `optional` **onTouchEndCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:292

#### Inherited from

`RACMenuProps.onTouchEndCapture`

***

### onTouchMove?

> `optional` **onTouchMove**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:293

#### Inherited from

`RACMenuProps.onTouchMove`

***

### onTouchMoveCapture?

> `optional` **onTouchMoveCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:294

#### Inherited from

`RACMenuProps.onTouchMoveCapture`

***

### onTouchStart?

> `optional` **onTouchStart**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:295

#### Inherited from

`RACMenuProps.onTouchStart`

***

### onTouchStartCapture?

> `optional` **onTouchStartCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:296

#### Inherited from

`RACMenuProps.onTouchStartCapture`

***

### onPointerDown?

> `optional` **onPointerDown**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:299

#### Inherited from

`RACMenuProps.onPointerDown`

***

### onPointerDownCapture?

> `optional` **onPointerDownCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:300

#### Inherited from

`RACMenuProps.onPointerDownCapture`

***

### onPointerMove?

> `optional` **onPointerMove**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:301

#### Inherited from

`RACMenuProps.onPointerMove`

***

### onPointerMoveCapture?

> `optional` **onPointerMoveCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:302

#### Inherited from

`RACMenuProps.onPointerMoveCapture`

***

### onPointerUp?

> `optional` **onPointerUp**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:303

#### Inherited from

`RACMenuProps.onPointerUp`

***

### onPointerUpCapture?

> `optional` **onPointerUpCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:304

#### Inherited from

`RACMenuProps.onPointerUpCapture`

***

### onPointerCancel?

> `optional` **onPointerCancel**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:305

#### Inherited from

`RACMenuProps.onPointerCancel`

***

### onPointerCancelCapture?

> `optional` **onPointerCancelCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:306

#### Inherited from

`RACMenuProps.onPointerCancelCapture`

***

### onPointerEnter?

> `optional` **onPointerEnter**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:307

#### Inherited from

`RACMenuProps.onPointerEnter`

***

### onPointerLeave?

> `optional` **onPointerLeave**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:308

#### Inherited from

`RACMenuProps.onPointerLeave`

***

### onPointerOver?

> `optional` **onPointerOver**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:309

#### Inherited from

`RACMenuProps.onPointerOver`

***

### onPointerOverCapture?

> `optional` **onPointerOverCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:310

#### Inherited from

`RACMenuProps.onPointerOverCapture`

***

### onPointerOut?

> `optional` **onPointerOut**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:311

#### Inherited from

`RACMenuProps.onPointerOut`

***

### onPointerOutCapture?

> `optional` **onPointerOutCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:312

#### Inherited from

`RACMenuProps.onPointerOutCapture`

***

### onGotPointerCapture?

> `optional` **onGotPointerCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:313

#### Inherited from

`RACMenuProps.onGotPointerCapture`

***

### onGotPointerCaptureCapture?

> `optional` **onGotPointerCaptureCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:314

#### Inherited from

`RACMenuProps.onGotPointerCaptureCapture`

***

### onLostPointerCapture?

> `optional` **onLostPointerCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:315

#### Inherited from

`RACMenuProps.onLostPointerCapture`

***

### onLostPointerCaptureCapture?

> `optional` **onLostPointerCaptureCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:316

#### Inherited from

`RACMenuProps.onLostPointerCaptureCapture`

***

### onScroll?

> `optional` **onScroll**: `UIEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:319

#### Inherited from

`RACMenuProps.onScroll`

***

### onScrollCapture?

> `optional` **onScrollCapture**: `UIEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:320

#### Inherited from

`RACMenuProps.onScrollCapture`

***

### onWheel?

> `optional` **onWheel**: `WheelEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:323

#### Inherited from

`RACMenuProps.onWheel`

***

### onWheelCapture?

> `optional` **onWheelCapture**: `WheelEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:324

#### Inherited from

`RACMenuProps.onWheelCapture`

***

### onAnimationStart?

> `optional` **onAnimationStart**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:327

#### Inherited from

`RACMenuProps.onAnimationStart`

***

### onAnimationStartCapture?

> `optional` **onAnimationStartCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:328

#### Inherited from

`RACMenuProps.onAnimationStartCapture`

***

### onAnimationEnd?

> `optional` **onAnimationEnd**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:329

#### Inherited from

`RACMenuProps.onAnimationEnd`

***

### onAnimationEndCapture?

> `optional` **onAnimationEndCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:330

#### Inherited from

`RACMenuProps.onAnimationEndCapture`

***

### onAnimationIteration?

> `optional` **onAnimationIteration**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:331

#### Inherited from

`RACMenuProps.onAnimationIteration`

***

### onAnimationIterationCapture?

> `optional` **onAnimationIterationCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:332

#### Inherited from

`RACMenuProps.onAnimationIterationCapture`

***

### onTransitionCancel?

> `optional` **onTransitionCancel**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:335

#### Inherited from

`RACMenuProps.onTransitionCancel`

***

### onTransitionCancelCapture?

> `optional` **onTransitionCancelCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:336

#### Inherited from

`RACMenuProps.onTransitionCancelCapture`

***

### onTransitionEnd?

> `optional` **onTransitionEnd**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:337

#### Inherited from

`RACMenuProps.onTransitionEnd`

***

### onTransitionEndCapture?

> `optional` **onTransitionEndCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:338

#### Inherited from

`RACMenuProps.onTransitionEndCapture`

***

### onTransitionRun?

> `optional` **onTransitionRun**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:339

#### Inherited from

`RACMenuProps.onTransitionRun`

***

### onTransitionRunCapture?

> `optional` **onTransitionRunCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:340

#### Inherited from

`RACMenuProps.onTransitionRunCapture`

***

### onTransitionStart?

> `optional` **onTransitionStart**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:341

#### Inherited from

`RACMenuProps.onTransitionStart`

***

### onTransitionStartCapture?

> `optional` **onTransitionStartCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:342

#### Inherited from

`RACMenuProps.onTransitionStartCapture`

***

### selectionMode?

> `optional` **selectionMode**: `SelectionMode`

Defined in: node\_modules/@react-types/shared/src/selection.d.ts:31

The type of selection that is allowed in the collection.

#### Inherited from

`RACMenuProps.selectionMode`

***

### disallowEmptySelection?

> `optional` **disallowEmptySelection**: `boolean`

Defined in: node\_modules/@react-types/shared/src/selection.d.ts:33

Whether the collection allows empty selection.

#### Inherited from

`RACMenuProps.disallowEmptySelection`

***

### selectedKeys?

> `optional` **selectedKeys**: `"all"` \| `Iterable`\<`Key`, `any`, `any`\>

Defined in: node\_modules/@react-types/shared/src/selection.d.ts:35

The currently selected keys in the collection (controlled).

#### Inherited from

`RACMenuProps.selectedKeys`

***

### defaultSelectedKeys?

> `optional` **defaultSelectedKeys**: `"all"` \| `Iterable`\<`Key`, `any`, `any`\>

Defined in: node\_modules/@react-types/shared/src/selection.d.ts:37

The initial selected keys in the collection (uncontrolled).

#### Inherited from

`RACMenuProps.defaultSelectedKeys`

***

### onSelectionChange()?

> `optional` **onSelectionChange**: (`keys`) => `void`

Defined in: node\_modules/@react-types/shared/src/selection.d.ts:39

Handler that is called when the selection changes.

#### Parameters

##### keys

`Selection`

#### Returns

`void`

#### Inherited from

`RACMenuProps.onSelectionChange`

***

### className?

> `optional` **className**: `ClassNameOrFunction`\<`MenuRenderProps`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:47

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

#### Inherited from

`RACMenuProps.className`

***

### style?

> `optional` **style**: `StyleOrFunction`\<`MenuRenderProps`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:49

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

#### Inherited from

`RACMenuProps.style`

***

### slot?

> `optional` **slot**: `string` \| `null`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:84

A slot name for the component. Slots allow the component to receive props from a parent component.
An explicit `null` value indicates that the local props completely override all props received from a parent.

#### Inherited from

`RACMenuProps.slot`

***

### children?

> `optional` **children**: `ReactNode` \| (`item`) => `ReactNode`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:585

The contents of the collection.

#### Inherited from

`RACMenuProps.children`

***

### dependencies?

> `optional` **dependencies**: readonly `any`[]

Defined in: node\_modules/react-aria-components/dist/types.d.ts:587

Values that should invalidate the item cache when using dynamic collections.

#### Inherited from

`RACMenuProps.dependencies`

***

### renderEmptyState()?

> `optional` **renderEmptyState**: () => `ReactNode`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1417

Provides content to display when there are no items in the list.

#### Returns

`ReactNode`

#### Inherited from

`RACMenuProps.renderEmptyState`

***

### label

> **label**: `string`

Defined in: [src/ui/primitives/Menu/Menu.tsx:44](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Menu/Menu.tsx#L44)

***

### variant?

> `optional` **variant**: `ButtonVariant`

Defined in: [src/ui/primitives/Menu/Menu.tsx:45](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Menu/Menu.tsx#L45)

***

### placement?

> `optional` **placement**: `Placement`

Defined in: [src/ui/primitives/Menu/Menu.tsx:46](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Menu/Menu.tsx#L46)

***

### icon?

> `optional` **icon**: `ReactNode`

Defined in: [src/ui/primitives/Menu/Menu.tsx:47](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Menu/Menu.tsx#L47)
