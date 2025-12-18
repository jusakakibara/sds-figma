[**SDS - API Reference**](../../../README.md)

***

[SDS - API Reference](../../../README.md) / [ui/primitives](../README.md) / TooltipProps

# Interface: TooltipProps

Defined in: [src/ui/primitives/Tooltip/Tooltip.tsx:11](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Tooltip/Tooltip.tsx#L11)

## Extends

- `Omit`\<`RACPopoverProps`, `"children"`\>

## Properties

### boundaryElement?

> `optional` **boundaryElement**: `Element`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:16

Element that that serves as the positioning boundary.

#### Default

```ts
document.body
```

#### Inherited from

`Omit.boundaryElement`

***

### scrollRef?

> `optional` **scrollRef**: `RefObject`\<`Element` \| `null`\>

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:33

A ref for the scrollable region within the overlay.

#### Default

```ts
overlayRef
```

#### Inherited from

`Omit.scrollRef`

***

### shouldUpdatePosition?

> `optional` **shouldUpdatePosition**: `boolean`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:38

Whether the overlay should update its position automatically.

#### Default

```ts
true
```

#### Inherited from

`Omit.shouldUpdatePosition`

***

### maxHeight?

> `optional` **maxHeight**: `number`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:45

The maxHeight specified for the overlay element.
By default, it will take all space up to the current viewport height.

#### Inherited from

`Omit.maxHeight`

***

### arrowBoundaryOffset?

> `optional` **arrowBoundaryOffset**: `number`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:50

The minimum distance the arrow's edge should be from the edge of the overlay element.

#### Default

```ts
0
```

#### Inherited from

`Omit.arrowBoundaryOffset`

***

### arrowRef?

> `optional` **arrowRef**: `RefObject`\<`Element` \| `null`\>

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:246

A ref for the popover arrow element.

#### Inherited from

`Omit.arrowRef`

***

### isNonModal?

> `optional` **isNonModal**: `boolean`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:261

Whether the popover is non-modal, i.e. elements outside the popover may be
interacted with by assistive technologies.

Most popovers should not use this option as it may negatively impact the screen
reader experience. Only use with components such as combobox, which are designed
to handle this situation carefully.

#### Inherited from

`Omit.isNonModal`

***

### isKeyboardDismissDisabled?

> `optional` **isKeyboardDismissDisabled**: `boolean`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:270

Whether pressing the escape key to close the popover should be disabled.

Most popovers should not use this option. When set to true, an alternative
way to close the popover with a keyboard must be provided.

#### Default

```ts
false
```

#### Inherited from

`Omit.isKeyboardDismissDisabled`

***

### shouldCloseOnInteractOutside()?

> `optional` **shouldCloseOnInteractOutside**: (`element`) => `boolean`

Defined in: node\_modules/@react-aria/overlays/dist/types.d.ts:277

When user interacts with the argument element outside of the popover ref,
return true if onClose should be called. This gives you a chance to filter
out interaction with elements that should not dismiss the popover.
By default, onClose will always be called on interaction outside the popover ref.

#### Parameters

##### element

`Element`

#### Returns

`boolean`

#### Inherited from

`Omit.shouldCloseOnInteractOutside`

***

### placement?

> `optional` **placement**: `Placement`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:30

The placement of the element with respect to its anchor element.

#### Default

```ts
'bottom'
```

#### Inherited from

`Omit.placement`

***

### containerPadding?

> `optional` **containerPadding**: `number`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:36

The placement padding that should be applied between the element and its
surrounding container.

#### Default

```ts
12
```

#### Inherited from

`Omit.containerPadding`

***

### crossOffset?

> `optional` **crossOffset**: `number`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:48

The additional offset applied along the cross axis between the element and its
anchor element.

#### Default

```ts
0
```

#### Inherited from

`Omit.crossOffset`

***

### shouldFlip?

> `optional` **shouldFlip**: `boolean`

Defined in: node\_modules/@react-types/overlays/src/index.d.ts:54

Whether the element should flip its orientation (e.g. top to bottom or left to right) when
there is insufficient room for it to render completely.

#### Default

```ts
true
```

#### Inherited from

`Omit.shouldFlip`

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

### dir?

> `optional` **dir**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:247

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`dir`](DialogButtonProps.md#dir)

***

### lang?

> `optional` **lang**: `string`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:248

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`lang`](DialogButtonProps.md#lang)

***

### hidden?

> `optional` **hidden**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:249

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`hidden`](DialogButtonProps.md#hidden)

***

### inert?

> `optional` **inert**: `boolean`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:250

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`inert`](DialogButtonProps.md#inert)

***

### translate?

> `optional` **translate**: `"yes"` \| `"no"`

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:251

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`translate`](DialogButtonProps.md#translate)

***

### onClick?

> `optional` **onClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:267

#### Inherited from

`Omit.onClick`

***

### onClickCapture?

> `optional` **onClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:268

#### Inherited from

`Omit.onClickCapture`

***

### onAuxClick?

> `optional` **onAuxClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:269

#### Inherited from

`Omit.onAuxClick`

***

### onAuxClickCapture?

> `optional` **onAuxClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:270

#### Inherited from

`Omit.onAuxClickCapture`

***

### onContextMenu?

> `optional` **onContextMenu**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:271

#### Inherited from

`Omit.onContextMenu`

***

### onContextMenuCapture?

> `optional` **onContextMenuCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:272

#### Inherited from

`Omit.onContextMenuCapture`

***

### onDoubleClick?

> `optional` **onDoubleClick**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:273

#### Inherited from

`Omit.onDoubleClick`

***

### onDoubleClickCapture?

> `optional` **onDoubleClickCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:274

#### Inherited from

`Omit.onDoubleClickCapture`

***

### onMouseDown?

> `optional` **onMouseDown**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:275

#### Inherited from

`Omit.onMouseDown`

***

### onMouseDownCapture?

> `optional` **onMouseDownCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:276

#### Inherited from

`Omit.onMouseDownCapture`

***

### onMouseEnter?

> `optional` **onMouseEnter**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:277

#### Inherited from

`Omit.onMouseEnter`

***

### onMouseLeave?

> `optional` **onMouseLeave**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:278

#### Inherited from

`Omit.onMouseLeave`

***

### onMouseMove?

> `optional` **onMouseMove**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:279

#### Inherited from

`Omit.onMouseMove`

***

### onMouseMoveCapture?

> `optional` **onMouseMoveCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:280

#### Inherited from

`Omit.onMouseMoveCapture`

***

### onMouseOut?

> `optional` **onMouseOut**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:281

#### Inherited from

`Omit.onMouseOut`

***

### onMouseOutCapture?

> `optional` **onMouseOutCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:282

#### Inherited from

`Omit.onMouseOutCapture`

***

### onMouseOver?

> `optional` **onMouseOver**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:283

#### Inherited from

`Omit.onMouseOver`

***

### onMouseOverCapture?

> `optional` **onMouseOverCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:284

#### Inherited from

`Omit.onMouseOverCapture`

***

### onMouseUp?

> `optional` **onMouseUp**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:285

#### Inherited from

`Omit.onMouseUp`

***

### onMouseUpCapture?

> `optional` **onMouseUpCapture**: `MouseEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:286

#### Inherited from

`Omit.onMouseUpCapture`

***

### onTouchCancel?

> `optional` **onTouchCancel**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:289

#### Inherited from

`Omit.onTouchCancel`

***

### onTouchCancelCapture?

> `optional` **onTouchCancelCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:290

#### Inherited from

`Omit.onTouchCancelCapture`

***

### onTouchEnd?

> `optional` **onTouchEnd**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:291

#### Inherited from

`Omit.onTouchEnd`

***

### onTouchEndCapture?

> `optional` **onTouchEndCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:292

#### Inherited from

`Omit.onTouchEndCapture`

***

### onTouchMove?

> `optional` **onTouchMove**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:293

#### Inherited from

`Omit.onTouchMove`

***

### onTouchMoveCapture?

> `optional` **onTouchMoveCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:294

#### Inherited from

`Omit.onTouchMoveCapture`

***

### onTouchStart?

> `optional` **onTouchStart**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:295

#### Inherited from

`Omit.onTouchStart`

***

### onTouchStartCapture?

> `optional` **onTouchStartCapture**: `TouchEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:296

#### Inherited from

`Omit.onTouchStartCapture`

***

### onPointerDown?

> `optional` **onPointerDown**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:299

#### Inherited from

`Omit.onPointerDown`

***

### onPointerDownCapture?

> `optional` **onPointerDownCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:300

#### Inherited from

`Omit.onPointerDownCapture`

***

### onPointerMove?

> `optional` **onPointerMove**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:301

#### Inherited from

`Omit.onPointerMove`

***

### onPointerMoveCapture?

> `optional` **onPointerMoveCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:302

#### Inherited from

`Omit.onPointerMoveCapture`

***

### onPointerUp?

> `optional` **onPointerUp**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:303

#### Inherited from

`Omit.onPointerUp`

***

### onPointerUpCapture?

> `optional` **onPointerUpCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:304

#### Inherited from

`Omit.onPointerUpCapture`

***

### onPointerCancel?

> `optional` **onPointerCancel**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:305

#### Inherited from

`Omit.onPointerCancel`

***

### onPointerCancelCapture?

> `optional` **onPointerCancelCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:306

#### Inherited from

`Omit.onPointerCancelCapture`

***

### onPointerEnter?

> `optional` **onPointerEnter**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:307

#### Inherited from

`Omit.onPointerEnter`

***

### onPointerLeave?

> `optional` **onPointerLeave**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:308

#### Inherited from

`Omit.onPointerLeave`

***

### onPointerOver?

> `optional` **onPointerOver**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:309

#### Inherited from

`Omit.onPointerOver`

***

### onPointerOverCapture?

> `optional` **onPointerOverCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:310

#### Inherited from

`Omit.onPointerOverCapture`

***

### onPointerOut?

> `optional` **onPointerOut**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:311

#### Inherited from

`Omit.onPointerOut`

***

### onPointerOutCapture?

> `optional` **onPointerOutCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:312

#### Inherited from

`Omit.onPointerOutCapture`

***

### onGotPointerCapture?

> `optional` **onGotPointerCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:313

#### Inherited from

`Omit.onGotPointerCapture`

***

### onGotPointerCaptureCapture?

> `optional` **onGotPointerCaptureCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:314

#### Inherited from

`Omit.onGotPointerCaptureCapture`

***

### onLostPointerCapture?

> `optional` **onLostPointerCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:315

#### Inherited from

`Omit.onLostPointerCapture`

***

### onLostPointerCaptureCapture?

> `optional` **onLostPointerCaptureCapture**: `PointerEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:316

#### Inherited from

`Omit.onLostPointerCaptureCapture`

***

### onScroll?

> `optional` **onScroll**: `UIEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:319

#### Inherited from

`Omit.onScroll`

***

### onScrollCapture?

> `optional` **onScrollCapture**: `UIEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:320

#### Inherited from

`Omit.onScrollCapture`

***

### onWheel?

> `optional` **onWheel**: `WheelEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:323

#### Inherited from

`Omit.onWheel`

***

### onWheelCapture?

> `optional` **onWheelCapture**: `WheelEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:324

#### Inherited from

`Omit.onWheelCapture`

***

### onAnimationStart?

> `optional` **onAnimationStart**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:327

#### Inherited from

`Omit.onAnimationStart`

***

### onAnimationStartCapture?

> `optional` **onAnimationStartCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:328

#### Inherited from

`Omit.onAnimationStartCapture`

***

### onAnimationEnd?

> `optional` **onAnimationEnd**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:329

#### Inherited from

`Omit.onAnimationEnd`

***

### onAnimationEndCapture?

> `optional` **onAnimationEndCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:330

#### Inherited from

`Omit.onAnimationEndCapture`

***

### onAnimationIteration?

> `optional` **onAnimationIteration**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:331

#### Inherited from

`Omit.onAnimationIteration`

***

### onAnimationIterationCapture?

> `optional` **onAnimationIterationCapture**: `AnimationEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:332

#### Inherited from

`Omit.onAnimationIterationCapture`

***

### onTransitionCancel?

> `optional` **onTransitionCancel**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:335

#### Inherited from

`Omit.onTransitionCancel`

***

### onTransitionCancelCapture?

> `optional` **onTransitionCancelCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:336

#### Inherited from

`Omit.onTransitionCancelCapture`

***

### onTransitionEnd?

> `optional` **onTransitionEnd**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:337

#### Inherited from

`Omit.onTransitionEnd`

***

### onTransitionEndCapture?

> `optional` **onTransitionEndCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:338

#### Inherited from

`Omit.onTransitionEndCapture`

***

### onTransitionRun?

> `optional` **onTransitionRun**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:339

#### Inherited from

`Omit.onTransitionRun`

***

### onTransitionRunCapture?

> `optional` **onTransitionRunCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:340

#### Inherited from

`Omit.onTransitionRunCapture`

***

### onTransitionStart?

> `optional` **onTransitionStart**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:341

#### Inherited from

`Omit.onTransitionStart`

***

### onTransitionStartCapture?

> `optional` **onTransitionStartCapture**: `TransitionEventHandler`\<`HTMLDivElement`\>

Defined in: node\_modules/@react-types/shared/src/dom.d.ts:342

#### Inherited from

`Omit.onTransitionStartCapture`

***

### className?

> `optional` **className**: `ClassNameOrFunction`\<`PopoverRenderProps`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:47

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

#### Inherited from

`Omit.className`

***

### style?

> `optional` **style**: `StyleOrFunction`\<`PopoverRenderProps`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:49

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

#### Inherited from

`Omit.style`

***

### slot?

> `optional` **slot**: `string` \| `null`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:84

A slot name for the component. Slots allow the component to receive props from a parent component.
An explicit `null` value indicates that the local props completely override all props received from a parent.

#### Inherited from

[`DialogButtonProps`](DialogButtonProps.md).[`slot`](DialogButtonProps.md#slot)

***

### trigger?

> `optional` **trigger**: `string`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1322

The name of the component that triggered the popover. This is reflected on the element
as the `data-trigger` attribute, and can be used to provide specific
styles for the popover depending on which element triggered it.

#### Inherited from

`Omit.trigger`

***

### triggerRef?

> `optional` **triggerRef**: `RefObject`\<`Element` \| `null`\>

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1329

The ref for the element which the popover positions itself with respect to.

When used within a trigger component such as DialogTrigger, MenuTrigger, Select, etc.,
this is set automatically. It is only required when used standalone.

#### Inherited from

`Omit.triggerRef`

***

### isEntering?

> `optional` **isEntering**: `boolean`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1333

Whether the popover is currently performing an entry animation.

#### Inherited from

`Omit.isEntering`

***

### isExiting?

> `optional` **isExiting**: `boolean`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1337

Whether the popover is currently performing an exit animation.

#### Inherited from

`Omit.isExiting`

***

### ~~UNSTABLE\_portalContainer?~~

> `optional` **UNSTABLE\_portalContainer**: `Element`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1343

The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to.

#### Default

```ts
document.body
```

#### Deprecated

- Use a parent UNSAFE_PortalProvider to set your portal container instead.

#### Inherited from

`Omit.UNSTABLE_portalContainer`

***

### offset?

> `optional` **offset**: `number`

Defined in: node\_modules/react-aria-components/dist/types.d.ts:1349

The additional offset applied along the main axis between the element and its
anchor element.

#### Default

```ts
8
```

#### Inherited from

`Omit.offset`

***

### children

> **children**: `ReactNode`

Defined in: [src/ui/primitives/Tooltip/Tooltip.tsx:12](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/primitives/Tooltip/Tooltip.tsx#L12)
